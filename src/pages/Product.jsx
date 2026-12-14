import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PRODUCTS, REVIEWS } from '../lib/data.js'
import { useStore } from '../lib/store.jsx'
import { clp } from '../lib/utils.js'
import { ProductImage, PlatformTag } from '../components/ProductCard.jsx'

export default function Product() {
  const { id } = useParams()
  const product = PRODUCTS.find((p) => p.id === id)
  const { addToCart, stockOf } = useStore()
  const [qty, setQty] = useState(1)

  if (!product) return <p>Producto no encontrado. <Link to="/catalogo" className="text-inacap underline">Volver al catálogo</Link></p>

  const stock = stockOf(product.id)
  const reviews = REVIEWS[product.id] ?? REVIEWS.default
  const avg = reviews.reduce((s, r) => s + r.stars, 0) / reviews.length

  return (
    <div>
      <Link to="/catalogo" className="text-sm text-slate-500 hover:text-inacap">← Catálogo / {product.category}</Link>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div className="card aspect-square p-4"><ProductImage product={product} className="rounded-xl" /></div>

        <div className="space-y-4">
          <PlatformTag platform={product.platform} />
          <h1 className="text-3xl font-extrabold">{product.name}</h1>
          <p className="text-sm text-slate-600">{'★'.repeat(Math.round(avg))}{'☆'.repeat(5 - Math.round(avg))} {avg.toFixed(1)} · {reviews.length} reseñas</p>
          <p className="text-3xl font-extrabold text-inacap">{clp(product.price)}</p>
          <p className="text-lg">{product.benefit}</p>

          <div className="rounded-xl bg-celeste/10 p-4 text-sm">
            <p className="font-bold">✅ Compatible con: {product.platform}</p>
            <p className="mt-2 font-bold">📦 Qué incluye:</p>
            <ul className="ml-5 list-disc">{product.includes.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>

          <p className={`font-semibold ${stock === 0 ? 'text-slate-400' : stock <= 3 ? 'text-orange-600' : 'text-green-700'}`}>
            {stock === 0 ? 'Agotado' : stock <= 3 ? `⚠️ Quedan ${stock} unidades` : `En stock (${stock} disponibles)`}
          </p>

          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full border-2 border-slate-300">
              <button className="px-4 py-2 text-lg font-bold" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span className="w-8 text-center font-bold">{qty}</span>
              <button className="px-4 py-2 text-lg font-bold" onClick={() => setQty((q) => Math.min(stock, q + 1))}>+</button>
            </div>
            <button className="btn-primary flex-1" disabled={stock === 0} onClick={() => addToCart(product.id, qty)}>Agregar al carrito</button>
          </div>

          <p className="text-sm text-slate-600">
            🚚 Envío desde $3.990, gratis sobre $100.000 · ↩️ <Link to="/politicas" className="text-inacap underline">10 días para devoluciones</Link>
          </p>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="mb-3 text-2xl font-extrabold">Reseñas de compradores</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {reviews.map((r) => (
            <div key={r.name} className="card p-4">
              <p className="text-gold">{'★'.repeat(r.stars)}<span className="text-slate-300">{'★'.repeat(5 - r.stars)}</span></p>
              <p className="mt-1">"{r.text}"</p>
              <p className="mt-2 text-sm font-semibold text-slate-500">{r.name} · Compra verificada</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}