import { products } from '../data/products'
import { platforms } from '../data/platforms'
import { articles } from '../data/articles'
import { services } from '../data/services'

/**
 * Integration boundary.
 *
 * Every screen reads through this module. When the Django REST Framework
 * backend exists, set VITE_USE_MOCK=false and VITE_API_BASE_URL to the API
 * origin; the exported shapes stay identical, so components do not change.
 *
 * Planned endpoints (DRF):
 *   GET /api/products/?search=&category=&type=&max_price=&ordering=
 *   GET /api/products/:slug/
 *   GET /api/platforms/            GET /api/platforms/:slug/
 *   GET /api/articles/?category=&search=
 *   GET /api/articles/:slug/related/
 *   GET /api/services/             GET /api/services/:slug/
 *   POST /api/contact/             POST /api/newsletter/
 *   POST /api/orders/              (not implemented — needs payment provider)
 */
const API_BASE = import.meta.env.VITE_API_BASE_URL ?? ''
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'
const MOCK_LATENCY = 240

class ApiError extends Error {
  constructor(message, status = 500, payload) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.payload = payload
  }
}

function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms)
    if (signal) {
      signal.addEventListener(
        'abort',
        () => {
          clearTimeout(timer)
          reject(new DOMException('Aborted', 'AbortError'))
        },
        { once: true },
      )
    }
  })
}

/** Fetch wrapper for the future API. Kept minimal and explicit. */
async function request(path, { signal, ...options } = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    signal,
    ...options,
  })
  if (!response.ok) {
    let payload
    try {
      payload = await response.json()
    } catch {
      payload = null
    }
    throw new ApiError(`Request failed: ${response.status}`, response.status, payload)
  }
  return response.status === 204 ? null : response.json()
}

function normalizeList(payload) {
  if (!payload) return []
  return Array.isArray(payload) ? payload : (payload.results ?? [])
}

/* --------------------------------- Products -------------------------------- */

export const catalogApi = {
  async listProducts({ search = '', category = 'all', type = 'all', maxPrice = null, sort = 'featured', signal } = {}) {
    if (!USE_MOCK) {
      const params = new URLSearchParams()
      if (search) params.set('search', search)
      if (category !== 'all') params.set('category', category)
      if (type !== 'all') params.set('type', type)
      if (maxPrice != null) params.set('max_price', maxPrice)
      params.set('ordering', sort)
      return normalizeList(await request(`/api/products/?${params}`, { signal }))
    }

    await delay(MOCK_LATENCY, signal)
    const query = search.trim().toLowerCase()
    let result = products.filter((product) => {
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.slug.includes(query) ||
        [product.tagline?.en, product.tagline?.fa, product.description?.en, product.description?.fa, product.family?.en, product.family?.fa]
          .join(' ')
          .toLowerCase()
          .includes(query)
      const matchesCategory = category === 'all' || product.category === category
      const matchesType = type === 'all' || product.type === type
      const matchesPrice = maxPrice == null || product.price <= maxPrice
      return matchesQuery && matchesCategory && matchesType && matchesPrice
    })

    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price)
    else if (sort === 'newest') result = [...result].reverse()
    else result = [...result].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))

    return result
  },

  async getProduct(slug, { signal } = {}) {
    if (!USE_MOCK) return request(`/api/products/${slug}/`, { signal })
    await delay(MOCK_LATENCY - 100, signal)
    return products.find((product) => product.slug === slug) ?? null
  },

  async getRelatedProducts(slug, limit = 3, { signal } = {}) {
    if (!USE_MOCK) return normalizeList(await request(`/api/products/${slug}/related/`, { signal }))
    await delay(120, signal)
    const current = products.find((product) => product.slug === slug)
    if (!current) return products.slice(0, limit)
    const sameCategory = products.filter((p) => p.slug !== slug && p.category === current.category)
    const others = products.filter((p) => p.slug !== slug && p.category !== current.category)
    return [...sameCategory, ...others].slice(0, limit)
  },
}

/* -------------------------------- Platforms -------------------------------- */

export const platformApi = {
  async listPlatforms({ signal } = {}) {
    if (!USE_MOCK) return normalizeList(await request('/api/platforms/', { signal }))
    await delay(160, signal)
    return platforms
  },
  async getPlatform(slug, { signal } = {}) {
    if (!USE_MOCK) return request(`/api/platforms/${slug}/`, { signal })
    await delay(160, signal)
    return platforms.find((platform) => platform.slug === slug) ?? null
  },
}

/* --------------------------------- Insights -------------------------------- */

export const editorialApi = {
  async listArticles({ search = '', category = 'all', signal } = {}) {
    if (!USE_MOCK) {
      const params = new URLSearchParams()
      if (search) params.set('search', search)
      if (category !== 'all') params.set('category', category)
      return normalizeList(await request(`/api/articles/?${params}`, { signal }))
    }
    await delay(MOCK_LATENCY, signal)
    const query = search.trim().toLowerCase()
    return articles.filter((article) => {
      const haystack = [article.title.en, article.title.fa, article.excerpt.en, article.excerpt.fa, article.category].join(' ')
      const matchesQuery = !query || haystack.toLowerCase().includes(query)
      const matchesCategory = category === 'all' || article.category === category
      return matchesQuery && matchesCategory
    })
  },

  async getArticle(slug, { signal } = {}) {
    if (!USE_MOCK) return request(`/api/articles/${slug}/`, { signal })
    await delay(140, signal)
    return articles.find((article) => article.slug === slug) ?? null
  },

  async getRelatedArticles(slug, limit = 3, { signal } = {}) {
    if (!USE_MOCK) return normalizeList(await request(`/api/articles/${slug}/related/`, { signal }))
    await delay(100, signal)
    const current = articles.find((article) => article.slug === slug)
    const pool = articles.filter((article) => article.slug !== slug)
    if (!current) return pool.slice(0, limit)
    return [...pool.filter((a) => a.category === current.category), ...pool.filter((a) => a.category !== current.category)].slice(0, limit)
  },
}

/* --------------------------------- Services -------------------------------- */

export const serviceApi = {
  async listServices({ signal } = {}) {
    if (!USE_MOCK) return normalizeList(await request('/api/services/', { signal }))
    await delay(140, signal)
    return services
  },
  async getService(slug, { signal } = {}) {
    if (!USE_MOCK) return request(`/api/services/${slug}/`, { signal })
    await delay(140, signal)
    return services.find((service) => service.slug === slug) ?? null
  },
}

/* ------------------------------ Forms / orders ----------------------------- */

export const contactApi = {
  /**
   * In mock mode this deliberately resolves without transmitting anything and
   * reports { transmitted: false } so the UI can be honest about it.
   */
  async submit(payload, { signal } = {}) {
    if (!USE_MOCK) {
      return request('/api/contact/', { method: 'POST', body: JSON.stringify(payload), signal })
    }
    await delay(700, signal)
    return { transmitted: false, receivedAt: new Date().toISOString(), payload }
  },
  async subscribe(email, { signal } = {}) {
    if (!USE_MOCK) {
      return request('/api/newsletter/', { method: 'POST', body: JSON.stringify({ email }), signal })
    }
    await delay(500, signal)
    return { transmitted: false, email }
  },
}

export const orderApi = {
  /**
   * Orders are intentionally not implementable without a payment provider and
   * are never simulated as successful. The checkout UI calls this only to
   * surface a clear "not available" result.
   */
  async create() {
    throw new ApiError('Checkout is not available in this frontend build.', 501, {
      reason: 'payment_provider_not_configured',
    })
  },
}

export { ApiError, USE_MOCK, API_BASE }
