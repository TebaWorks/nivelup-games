import { Link } from 'react-router-dom'
import { PRODUCTS, CATEGORIES } from '../lib/data.js'
import ProductCard from '../components/ProductCard.jsx'

const CAT_ICON = { Consolas: '🎮', Juegos: '💿', Accesorios: '🎧' }

export default function Home() {
  const featured = [PRODUCTS[0], PRODUCTS[4], PRODUCTS[6], PRODUCTS[1]]

  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-ink to-[#2d4560] p-8 text-white sm:p-12">
        <p className="mb-3 inline-block rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">Envío a todo Chile</p>
        <h1 className="max-w-xl text-3xl font-extrabold leading-tight sm:text-5xl">
          Tu próximo nivel <span className="text-gold">empieza aquí</span>
        </h1>
        <p className="mt-4 max-w-lg text-white/80">
          Juegos, consolas y accesorios ordenados por plataforma. Sabes qué es compatible con tu consola, cuánto cuesta el envío y cuándo llega, antes de pagar.
        </p>
        <Link to="/catalogo" className="btn-primary mt-6">Ver catálogo →</Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          ['✅', 'Compatibilidad clara', 'Cada producto indica para qué consola es.'],
          ['🚚', 'Costo de envío visible', 'Lo ves en el carrito, sin sorpresas al pagar.'],
          ['↩️', '10 días para devolver', 'Si no es lo que esperabas, lo devuelves.'],
        ].map(([icon, title, text]) => (
          <div key={title} className="card flex gap-3 p-5">
            <span className="text-3xl">{icon}</span>
            <div><p className="font-bold">{title}</p><p className="text-sm text-slate-600">{text}</p></div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-extrabold">Compra por categoría</h2>
        <div className="grid grid-cols-3 gap-3">
          {CATEGORIES.map((c) => (
            <Link key={c} to={`/catalogo?cat=${c}`} className="card p-5 text-center transition hover:border-inacap">
              <div className="text-4xl">{CAT_ICON[c]}</div>
              <p className="mt-2 font-bold">{c}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-extrabold">Destacados</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  )
}