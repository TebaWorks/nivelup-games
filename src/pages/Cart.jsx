import { Link } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { clp } from '../lib/utils.js'
import { FREE_SHIPPING_FROM } from '../lib/data.js'
import { ProductImage } from '../components/ProductCard.jsx'

export default function Cart() {
  const { cartItems, subtotal, setQty } = useStore()

  if (!cartItems.length)
    return (
      <div className="card mx-auto max-w-md p-10 text-center">
        <p className="text-5xl">🛒</p>
        <p className="mt-3 text-xl font-bold">Tu carrito está vacío</p>
        <Link to="/catalogo" className="btn-primary mt-5">Ver catálogo</Link>
      </div>
    )

  const missing = FREE_SHIPPING_FROM - subtotal

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div>
        <h1 className="mb-4 text-3xl font-extrabold">Carrito</h1>
        <div className="space-y-3">
          {cartItems.map(({ id, qty, product }) => (
            <div key={id} className="card flex items-center gap-4 p-3">
              <div className="h-20 w-20 shrink-0"><ProductImage product={product} className="rounded-lg" /></div>
              <div className="flex-1">
                <p className="font-bold">{product.name}</p>
                <p className="text-sm text-slate-500">{product.platform} · {clp(product.price)} c/u</p>
                <div className="mt-2 flex items-center gap-2">
                  <button className="h-8 w-8 rounded-full border font-bold" onClick={() => setQty(id, qty - 1)}>−</button>
                  <span className="w-6 text-center font-bold">{qty}</span>
                  <button className="h-8 w-8 rounded-full border font-bold" onClick={() => setQty(id, qty + 1)}>+</button>
                  <button className="ml-3 text-sm text-slate-500 underline" onClick={() => setQty(id, 0)}>Eliminar</button>
                </div>
              </div>
              <p className="font-extrabold">{clp(product.price * qty)}</p>
            </div>
          ))}
        </div>
      </div>

      <aside className="card h-fit space-y-3 p-5">
        <p className="text-lg font-extrabold">Resumen</p>
        <div className="flex justify-between"><span>Subtotal</span><span className="font-bold">{clp(subtotal)}</span></div>
        <p className="text-sm text-slate-600">
          {missing > 0 ? `🚚 Te faltan ${clp(missing)} para envío gratis` : '🎉 ¡Tienes envío gratis!'}
        </p>
        <p className="text-xs text-slate-500">El costo de envío exacto se calcula según tu región en el siguiente paso, antes de pagar.</p>
        <Link to="/checkout" className="btn-primary w-full">Ir a pagar</Link>
        <p className="text-center text-xs text-slate-500">🔒 Compra como invitado, sin crear cuenta</p>
      </aside>
    </div>
  )
}