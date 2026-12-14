import { createContext, useContext, useEffect, useState } from 'react'
import { PRODUCTS } from './data.js'

const StoreContext = createContext(null)

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('nug_cart', []))
  const [orders, setOrders] = useState(() => load('nug_orders', []))
  const [sold, setSold] = useState(() => load('nug_sold', {}))
  const [toast, setToast] = useState('')

  useEffect(() => { localStorage.setItem('nug_cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('nug_orders', JSON.stringify(orders)) }, [orders])
  useEffect(() => { localStorage.setItem('nug_sold', JSON.stringify(sold)) }, [sold])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2500)
    return () => clearTimeout(t)
  }, [toast])

  // Stock real = stock inicial - unidades vendidas en pedidos de prueba
  const stockOf = (id) => {
    const p = PRODUCTS.find((x) => x.id === id)
    return Math.max(0, (p?.stock ?? 0) - (sold[id] ?? 0))
  }

  const addToCart = (id, qty = 1) => {
    const inCart = cart.find((i) => i.id === id)?.qty ?? 0
    if (inCart + qty > stockOf(id)) {
      setToast('No hay más unidades disponibles de este producto')
      return
    }
    setCart((c) => (inCart ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i)) : [...c, { id, qty }]))
    setToast('Producto agregado al carrito ✔')
  }

  const setQty = (id, qty) => {
    if (qty < 1) return setCart((c) => c.filter((i) => i.id !== id))
    if (qty > stockOf(id)) return setToast('Alcanzaste el stock disponible')
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty } : i)))
  }

  const cartItems = cart
    .map((i) => ({ ...i, product: PRODUCTS.find((p) => p.id === i.id) }))
    .filter((i) => i.product)
  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.qty, 0)
  const count = cart.reduce((s, i) => s + i.qty, 0)

  const placeOrder = (order) => {
    const id = 'NUG-' + (1040 + orders.length + 1)
    const full = { ...order, id, date: new Date().toISOString(), items: cartItems.map((i) => ({ id: i.id, name: i.product.name, price: i.product.price, qty: i.qty })) }
    setOrders((o) => [...o, full])
    setSold((s) => {
      const n = { ...s }
      cartItems.forEach((i) => { n[i.id] = (n[i.id] ?? 0) + i.qty })
      return n
    })
    setCart([])
    return id
  }

  const value = { cart, cartItems, subtotal, count, addToCart, setQty, stockOf, orders, placeOrder, toast, setToast }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)