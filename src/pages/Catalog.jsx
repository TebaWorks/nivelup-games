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
  const filterBtn = (active) =>
    `rounded-md px-4 py-2 text-sm font-bold uppercase tracking-wide transition ${active ? 'bg-inacap text-white' : 'bg-panel-2 text-white/85 hover:bg-[#404040]'}`
  const tab = (active) =>
    `-mb-px border-t-2 px-5 py-2 text-sm font-black uppercase tracking-wide ${active ? 'rounded-t-md border-accent bg-panel text-white' : 'border-transparent text-slate-500 hover:text-white'}`

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm font-bold uppercase text-slate-500">Consola</span>
        <button className={filterBtn(!plat)} onClick={() => update('plat', '')}>Todas</button>
        {PLATFORMS.map((p) => <button key={p} className={filterBtn(plat === p)} onClick={() => update('plat', p)}>{p}</button>)}
      </div>

      <p className="my-5 text-sm font-black uppercase tracking-widest text-white">{list.length} productos</p>

      <div className="flex flex-wrap gap-1 border-b border-white/10">
        <button className={tab(!cat)} onClick={() => update('cat', '')}>Todo</button>
        {CATEGORIES.map((c) => <button key={c} className={tab(cat === c)} onClick={() => update('cat', c)}>{c}</button>)}
      </div>

      <div className="rounded-b-xl border border-t-0 border-white/10 p-4">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  )
}