import { useEffect } from 'react'

function upsertMeta(attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/**
 * Lightweight document metadata management (title, description, OG tags).
 * Kept dependency-free so a future SSR/DRF-templated setup can replace it.
 */
export default function useDocumentMeta({ title, description, type = 'website', image }) {
  useEffect(() => {
    if (title) {
      document.title = title
      upsertMeta('property', 'og:title', title)
    }
    if (description) {
      upsertMeta('name', 'description', description)
      upsertMeta('property', 'og:description', description)
    }
    upsertMeta('property', 'og:type', type)
    if (image) upsertMeta('property', 'og:image', image)
  }, [title, description, type, image])
}
