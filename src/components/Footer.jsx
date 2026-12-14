import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-10 border-t-2 border-repo-line bg-[#171717] text-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3">
        <div>
          <p className="text-lg font-black text-[#a78bfa]">NIVELUP <span className="text-gold">GAMES</span></p>
          <p className="mt-2 text-sm text-white/60">Consolas, juegos y accesorios con compatibilidad clara y envío a todo Chile.</p>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-bold uppercase text-accent">Compra con confianza</p>
          <ul className="space-y-1 text-white/75">
            <li><Link to="/politicas" className="hover:text-white">Envíos y plazos</Link></li>
            <li><Link to="/politicas" className="hover:text-white">Devoluciones (10 días)</Link></li>
            <li>🔒 Sitio con HTTPS</li>
          </ul>
        </div>
        <div className="text-sm text-white/75">
          <p className="mb-2 font-bold uppercase text-accent">Medios de pago</p>
          <p>💳 Tarjeta de crédito y débito</p>
          <p>🏦 Transferencia bancaria</p>
        </div>
      </div>
      <p className="border-t border-white/10 py-3 text-center text-xs text-white/40">
        Tienda demo académica · INACAP · Comercio Electrónico · Sumativa 4 — No se realizan cobros reales
      </p>
    </footer>
  )
}