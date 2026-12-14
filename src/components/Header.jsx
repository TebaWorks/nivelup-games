import { Link, NavLink } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'

export default function Header() {
  const { count, toast } = useStore()
  const nav = ({ isActive }) =>
    `px-3 py-1 text-sm font-bold uppercase tracking-wide ${isActive ? 'text-gold' : 'text-white/85 hover:text-white'}`

  return (
    <header className="sticky top-0 z-30">
      <div className="bg-black/80 py-1.5 text-center text-xs font-semibold text-white/80">
        🚚 Envío gratis sobre $100.000 · 🔒 Pago seguro · ↩️ 10 días para devoluciones
      </div>
      <div className="border-y border-repo-line bg-repo">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-3xl">🎮</span>
            <span className="leading-none">
              <span className="block text-2xl font-black tracking-tight text-[#a78bfa]">NIVELUP</span>
              <span className="block text-xs font-bold tracking-[0.3em] text-gold">GAMES</span>
            </span>
          </Link>
          <nav className="hidden items-center md:flex">
            <NavLink to="/" end className={nav}>Inicio</NavLink>
            <NavLink to="/catalogo" className={nav}>Catálogo</NavLink>
            <NavLink to="/politicas" className={nav}>Envíos y devoluciones</NavLink>
          </nav>
          <Link to="/carrito" className="relative rounded-lg bg-inacap px-4 py-2 font-bold text-white shadow-[0_3px_0_#7a010a]" aria-label="Carrito">
            🛒 <span className="hidden sm:inline">Carrito</span>
            {count > 0 && (
              <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-gold text-xs font-extrabold text-black">{count}</span>
            )}
          </Link>
        </div>
        <nav className="flex justify-center pb-2 md:hidden">
          <NavLink to="/" end className={nav}>Inicio</NavLink>
          <NavLink to="/catalogo" className={nav}>Catálogo</NavLink>
          <NavLink to="/politicas" className={nav}>Envíos</NavLink>
        </nav>
      </div>
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-accent/50 bg-black px-5 py-3 text-sm font-semibold text-white shadow-lg">
          {toast}
        </div>
      )}
    </header>
  )
}