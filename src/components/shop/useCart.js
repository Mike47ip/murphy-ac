// src/components/shop/useCart.js  [MODIFIED: storage key is now exported as CART_KEY]
import { useCallback, useEffect, useMemo, useState } from 'react'
import { catalog, products } from '../../data/shop.js'

export const CART_KEY = 'murphy-cart-v1'
const MAX = 99

// Cart shape: { [catalogId]: quantity }, shared by AC units and services.
function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY) || '{}')
    return Object.fromEntries(
      Object.entries(parsed).filter(([id, q]) => catalog[id] && Number.isInteger(q) && q > 0 && q <= MAX),
    )
  } catch {
    return {}
  }
}

export default function useCart() {
  const [items, setItems] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable: cart still works for this visit */
    }
  }, [items])

  const setQty = useCallback((id, qty) => {
    setItems((prev) => {
      const q = Math.max(0, Math.min(MAX, Math.floor(qty)))
      const next = { ...prev }
      if (q === 0) delete next[id]
      else next[id] = q
      return next
    })
  }, [])

  const add = useCallback((id) => setItems((p) => ({ ...p, [id]: Math.min(MAX, (p[id] || 0) + 1) })), [])
  const clear = useCallback(() => setItems({}), [])

  return useMemo(() => {
    const lines = Object.entries(items).map(([id, qty]) => ({ item: catalog[id], qty, total: catalog[id].price * qty }))
    const unitLines = lines.filter((l) => products.some((p) => p.id === l.item.id))
    const serviceLines = lines.filter((l) => !products.some((p) => p.id === l.item.id))
    return {
      items,
      unitLines,
      serviceLines,
      unitCount: unitLines.reduce((n, l) => n + l.qty, 0),
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.total, 0),
      installQty: items.install || 0,
      setQty,
      add,
      clear,
    }
  }, [items, setQty, add, clear])
}