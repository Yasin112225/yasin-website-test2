import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import { products } from '../data/products'

const STORAGE_KEY = 'yasin.cart'

const CartContext = createContext(null)

function readCart() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    // Re-hydrate against the catalog so prices cannot be tampered with in storage.
    return parsed
      .map((line) => {
        const product = products.find((entry) => entry.id === line.id)
        if (!product) return null
        const quantity = Math.min(Math.max(Number(line.quantity) || 1, 1), 99)
        return { id: product.id, quantity }
      })
      .filter(Boolean)
  } catch {
    return []
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existing = state.find((line) => line.id === action.id)
      const max = action.max ?? 99
      if (existing) {
        return state.map((line) =>
          line.id === action.id ? { ...line, quantity: Math.min(line.quantity + action.quantity, max) } : line,
        )
      }
      return [...state, { id: action.id, quantity: Math.min(action.quantity, max) }]
    }
    case 'remove':
      return state.filter((line) => line.id !== action.id)
    case 'setQuantity': {
      if (action.quantity <= 0) return state.filter((line) => line.id !== action.id)
      return state.map((line) =>
        line.id === action.id ? { ...line, quantity: Math.min(action.quantity, action.max ?? 99) } : line,
      )
    }
    case 'clear':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(cartReducer, undefined, readCart)
  const [isOpen, setIsOpen] = useState(false)
  const [lastAdded, setLastAdded] = useState(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* cart still works in memory when storage is blocked */
    }
  }, [lines])

  const items = useMemo(
    () =>
      lines
        .map((line) => {
          const product = products.find((entry) => entry.id === line.id)
          if (!product) return null
          return { ...line, product, lineTotal: product.price * line.quantity }
        })
        .filter(Boolean),
    [lines],
  )

  const addItem = useCallback((product, quantity = 1, options = {}) => {
    dispatch({ type: 'add', id: product.id, quantity, max: product.type === 'subscription' ? 10 : 99 })
    setLastAdded({ id: product.id, at: Date.now() })
    if (options.open !== false) setIsOpen(true)
  }, [])

  const removeItem = useCallback((id) => dispatch({ type: 'remove', id }), [])
  const setQuantity = useCallback(
    (id, quantity) => dispatch({ type: 'setQuantity', id, quantity, max: 10 }),
    [],
  )
  const clearCart = useCallback(() => dispatch({ type: 'clear' }), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0)
  const hasPhysical = items.some((item) => item.product.type === 'physical')
  const shipping = subtotal === 0 ? 0 : hasPhysical ? 12 : 0
  const total = subtotal + shipping

  const value = useMemo(
    () => ({
      items,
      count,
      subtotal,
      shipping,
      total,
      hasPhysical,
      isEmpty: items.length === 0,
      addItem,
      removeItem,
      setQuantity,
      clearCart,
      isOpen,
      openCart,
      closeCart,
      lastAdded,
    }),
    [items, count, subtotal, shipping, total, hasPhysical, addItem, removeItem, setQuantity, clearCart, isOpen, openCart, closeCart, lastAdded],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
