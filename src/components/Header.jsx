import { Link, NavLink } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'

export default function Header() {
  const { count, toast } = useStore()
  const nav = ({ isActive }) => `px-2 py-1 font-semibold ${isActive ? 'text-gold' : 'text-white/90 hover:text-white'}`

  return (
    <header className="sticky top-0 z-30">
      <div className="bg-ink py-1.5 text-center text-xs font-semibold text-white">
        🚚 Envío gratis sobre $100.000 · 🔒 Pago seguro · ↩️ 10 días para devoluciones
      </div>
      <div className="border-b-4 border-gold bg-gradient-to-r from-inacap to-inacap-dark">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-xl shadow">🎮</span>
            <span className="text-xl font-extrabold text-white">NivelUp<span className="font-light text-gold"> Games</span></span>
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            <NavLink to="/" end className={nav}>Inicio</NavLink>
            <NavLink to="/catalogo" className={nav}>Catálogo</NavLink>
            <NavLink to="/politicas" className={nav}>Envíos y devoluciones</NavLink>
          </nav>
          <Link to="/carrito" className="relative rounded-full bg-white px-4 py-2 font-bold text-inacap shadow" aria-label="Carrito">
            🛒 <span className="hidden sm:inline">Carrito</span>
            {count > 0 && (
              <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-gold text-xs font-extrabold text-ink">{count}</span>
            )}
          </Link>
        </div>
        <nav className="flex justify-center gap-3 pb-2 text-sm md:hidden">
          <NavLink to="/" end className={nav}>Inicio</NavLink>
          <NavLink to="/catalogo" className={nav}>Catálogo</NavLink>
          <NavLink to="/politicas" className={nav}>Envíos</NavLink>
        </nav>
      </div>
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-lg">
          {toast}
        </div>
      )}
    </header>
  )
}