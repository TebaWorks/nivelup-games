import { Link } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { clp, imgSrc } from '../lib/utils.js'

const PLATFORM_COLOR = { PlayStation: 'bg-blue-600', Nintendo: 'bg-red-500', Xbox: 'bg-green-600' }

export function ProductImage({ product, className = '' }) {
  return product.img ? (
    <img src={imgSrc(product.img)} alt={product.name} className={`h-full w-full object-contain ${className}`} />
  ) : (
    <div className={`grid h-full w-full place-items-center bg-gradient-to-br from-slate-100 to-slate-200 text-6xl ${className}`}>{product.emoji}</div>
  )
}

export function PlatformTag({ platform }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold text-white ${PLATFORM_COLOR[platform]}`}>{platform}</span>
}

export default function ProductCard({ product }) {
  const { addToCart, stockOf } = useStore()
  const stock = stockOf(product.id)

  return (
    <div className="card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-md">
      <Link to={`/producto/${product.id}`} className="aspect-square bg-white p-3">
        <ProductImage product={product} className="rounded-xl" />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between">
          <PlatformTag platform={product.platform} />
          <span className="text-xs text-slate-500">{product.category}</span>
        </div>
        <Link to={`/producto/${product.id}`} className="font-bold leading-tight hover:text-inacap">{product.name}</Link>
        <p className="text-xl font-extrabold text-inacap">{clp(product.price)}</p>
        <p className={`text-xs font-semibold ${stock === 0 ? 'text-slate-400' : stock <= 3 ? 'text-orange-600' : 'text-green-700'}`}>
          {stock === 0 ? 'Agotado' : stock <= 3 ? `Quedan ${stock} unidades` : 'En stock'}
        </p>
        <button className="btn-primary mt-auto py-2 text-sm" disabled={stock === 0} onClick={() => addToCart(product.id)}>
          Agregar al carrito
        </button>
      </div>
    </div>
  )
}