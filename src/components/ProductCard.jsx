import { Link } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { clp, imgSrc } from '../lib/utils.js'
import { REVIEWS } from '../lib/data.js'
import { useState } from 'react'

// Franja de color por consola (como la de The Repo)
export const PLATFORM_COLOR = { PlayStation: 'bg-[#0070d1]', Nintendo: 'bg-[#e60012]', Xbox: 'bg-[#107c10]' }
const CATEGORY_PILL = {
  Consolas: 'bg-[#1e3a5f] text-[#8ab4f8]',
  Juegos: 'bg-[#3b2a5c] text-[#c4b5fd]',
  Accesorios: 'bg-[#4a2c1f] text-[#fdba74]',
}

export function ProductImage({ product, className = '' }) {
  const [failed, setFailed] = useState(false)
  const file = product.img || `${product.id}.jpg`

  return !failed ? (
    <img src={imgSrc(file)} alt={product.name} onError={() => setFailed(true)} className={`h-full w-full object-cover ${className}`} />
  ) : (
    <div className={`grid h-full w-full place-items-center bg-gradient-to-br from-[#3a3a3a] to-[#242424] text-6xl ${className}`}>{product.emoji}</div>
  )
}

export function PlatformTag({ platform }) {
  return <span className={`rounded-md px-2.5 py-0.5 text-xs font-bold text-white ${PLATFORM_COLOR[platform]}`}>{platform}</span>
}

export function CategoryPill({ category }) {
  return <span className={`pill ${CATEGORY_PILL[category]}`}>{category}</span>
}

export default function ProductCard({ product }) {
  const { addToCart, stockOf } = useStore()
  const stock = stockOf(product.id)
  const reviews = REVIEWS[product.id] ?? REVIEWS.default
  const avg = reviews.reduce((s, r) => s + r.stars, 0) / reviews.length

  return (
    <div className="card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-repo-line/60">
      <Link to={`/producto/${product.id}`} className="relative block">
        <div className="aspect-square"><ProductImage product={product} /></div>
        {stock > 0 && stock <= 3 && (
          <span className="absolute right-2 top-2 rounded-md bg-accent px-2 py-0.5 text-xs font-black text-white shadow">ÚLTIMAS</span>
        )}
        {stock === 0 && (
          <span className="absolute right-2 top-2 rounded-md bg-black/80 px-2 py-0.5 text-xs font-black text-white">AGOTADO</span>
        )}
        <div className={`py-1 text-center text-sm font-bold text-white ${PLATFORM_COLOR[product.platform]}`}>{product.platform}</div>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link to={`/producto/${product.id}`} className="line-clamp-2 text-lg font-bold leading-tight text-white hover:text-gold">{product.name}</Link>
        <div className="flex flex-wrap items-center gap-2">
          <CategoryPill category={product.category} />
          {stock > 3 && <span className="pill bg-[#1f3d2b] text-green-700">En stock</span>}
          {stock > 0 && stock <= 3 && <span className="pill bg-[#4a2c1f] text-orange-600">Quedan {stock}</span>}
        </div>
        <p className="text-2xl font-black text-gold">{clp(product.price)}</p>

        <div className="mt-auto flex items-center gap-4 border-t border-white/5 pt-3 text-sm font-bold text-white/80">
          <span>⭐ {avg.toFixed(1)}</span>
          <span>💬 {reviews.length}</span>
          <span>📦 {stock}</span>
        </div>
        <button className="btn-primary py-2 text-sm" disabled={stock === 0} onClick={() => addToCart(product.id)}>
          Agregar al carrito
        </button>
      </div>
    </div>
  )
}