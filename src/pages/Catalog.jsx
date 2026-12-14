import { useSearchParams } from 'react-router-dom'
import { PRODUCTS, CATEGORIES, PLATFORMS } from '../lib/data.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') ?? ''
  const plat = params.get('plat') ?? ''

  const update = (key, value) => {
    const p = new URLSearchParams(params)
    value ? p.set(key, value) : p.delete(key)
    setParams(p)
  }

  const list = PRODUCTS.filter((p) => (!cat || p.category === cat) && (!plat || p.platform === plat))
  const chip = (active) => `rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition ${active ? 'border-inacap bg-inacap text-white' : 'border-slate-300 bg-white hover:border-inacap'}`

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Catálogo</h1>
      <div className="mt-4 space-y-3">
        <div className="flex flex-wrap gap-2">
          <button className={chip(!cat)} onClick={() => update('cat', '')}>Todo</button>
          {CATEGORIES.map((c) => <button key={c} className={chip(cat === c)} onClick={() => update('cat', c)}>{c}</button>)}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-slate-500">Mi consola:</span>
          <button className={chip(!plat)} onClick={() => update('plat', '')}>Todas</button>
          {PLATFORMS.map((p) => <button key={p} className={chip(plat === p)} onClick={() => update('plat', p)}>{p}</button>)}
        </div>
      </div>
      <p className="my-4 text-sm text-slate-500">{list.length} producto(s)</p>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}