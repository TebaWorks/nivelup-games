import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { SHIPPING_ZONES, FREE_SHIPPING_FROM, COUPONS } from '../lib/data.js'
import { clp, validRut, validEmail, validCard, validExp, cardBrand, formatCard, formatExp } from '../lib/utils.js'

const DECLINED_CARD = '4000000000000002'

export default function Checkout() {
  const { cartItems, subtotal, placeOrder } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', rut: '', zone: '', address: '', method: 'card', card: '', exp: '', cvv: '' })
  const [errors, setErrors] = useState({})
  const [coupon, setCoupon] = useState('')
  const [discountRate, setDiscountRate] = useState(0)
  const [couponMsg, setCouponMsg] = useState('')
  const [status, setStatus] = useState('idle') // idle | processing | declined

  if (!cartItems.length)
    return <p className="card p-8 text-center">No hay productos para pagar. <Link to="/catalogo" className="text-inacap underline">Ir al catálogo</Link></p>

  const zone = SHIPPING_ZONES.find((z) => z.id === form.zone)
  const discount = Math.round(subtotal * discountRate)
  const shipping = !zone ? 0 : subtotal - discount >= FREE_SHIPPING_FROM ? 0 : zone.cost
  const total = subtotal - discount + shipping

  const set = (k) => (e) => {
    let v = e.target.value
    if (k === 'card') v = formatCard(v)
    if (k === 'exp') v = formatExp(v)
    if (k === 'cvv') v = v.replace(/\D/g, '').slice(0, 3)
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((er) => ({ ...er, [k]: undefined }))
    setStatus('idle')
  }

  const applyCoupon = () => {
    const rate = COUPONS[coupon.trim().toUpperCase()]
    if (rate) { setDiscountRate(rate); setCouponMsg(`✔ Cupón aplicado: ${rate * 100}% de descuento`) }
    else { setDiscountRate(0); setCouponMsg('✖ Cupón no válido') }
  }

  const validate = () => {
    const e = {}
    if (form.name.trim().length < 3) e.name = 'Ingresa tu nombre'
    if (!validEmail(form.email)) e.email = 'Correo no válido'
    if (!validRut(form.rut)) e.rut = 'RUT no válido (ej: 12.345.678-5)'
    if (!form.zone) e.zone = 'Elige tu región'
    if (form.address.trim().length < 5) e.address = 'Ingresa tu dirección y comuna'
    if (form.method === 'card') {
      if (!validCard(form.card)) e.card = 'Número de tarjeta no válido'
      if (!validExp(form.exp)) e.exp = 'Fecha no válida'
      if (form.cvv.length !== 3) e.cvv = 'CVV de 3 dígitos'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const pay = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus('processing')
    setTimeout(() => {
      if (form.method === 'card' && form.card.replace(/\s/g, '') === DECLINED_CARD) {
        setStatus('declined')
        return
      }
      const id = placeOrder({
        customer: { name: form.name, email: form.email, rut: form.rut, address: form.address, zone: zone.label, days: zone.days },
        method: form.method === 'card' ? `${cardBrand(form.card) || 'Tarjeta'} terminada en ${form.card.slice(-4)}` : 'Transferencia bancaria',
        status: form.method === 'card' ? 'Pagado' : 'Pendiente de transferencia',
        subtotal, discount, shipping, total,
      })
      navigate(`/confirmacion/${id}`)
    }, 2000)
  }

  const field = (k, label, props = {}) => (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <input className={`input mt-1 ${errors[k] ? 'input-error' : ''}`} value={form[k]} onChange={set(k)} {...props} />
      {errors[k] && <span className="text-xs font-semibold text-inacap">{errors[k]}</span>}
    </label>
  )

  return (
    <form onSubmit={pay} className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-6">
        <h1 className="text-3xl font-extrabold">Finalizar compra</h1>
        <p className="text-sm text-slate-500">Compra como invitado: solo pedimos lo necesario para enviarte tu pedido.</p>

        <section className="card space-y-3 p-5">
          <p className="text-lg font-bold">1. Datos de envío</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {field('name', 'Nombre completo', { autoComplete: 'name' })}
            {field('email', 'Correo (aquí llega tu confirmación)', { type: 'email', autoComplete: 'email' })}
            {field('rut', 'RUT (para tu boleta)', { placeholder: '12.345.678-5' })}
            <label className="block">
              <span className="text-sm font-semibold">Región</span>
              <select className={`input mt-1 ${errors.zone ? 'input-error' : ''}`} value={form.zone} onChange={set('zone')}>
                <option value="">Selecciona…</option>
                {SHIPPING_ZONES.map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}
              </select>
              {errors.zone && <span className="text-xs font-semibold text-inacap">{errors.zone}</span>}
            </label>
          </div>
          {field('address', 'Dirección y comuna', { placeholder: 'Av. Pajaritos 1234, Maipú', autoComplete: 'street-address' })}
          {zone && <p className="rounded-lg bg-celeste/10 p-3 text-sm">🚚 Envío a {zone.label}: <b>{shipping ? clp(shipping) : 'Gratis'}</b> · llega en {zone.days}</p>}
        </section>

        <section className="card space-y-3 p-5">
          <p className="text-lg font-bold">2. Pago</p>
          <div className="flex gap-2">
            {[['card', '💳 Tarjeta'], ['transfer', '🏦 Transferencia']].map(([m, l]) => (
              <button type="button" key={m} onClick={() => setForm((f) => ({ ...f, method: m }))}
                className={`flex-1 rounded-xl border-2 p-3 font-semibold ${form.method === m ? 'border-inacap bg-inacap/5' : 'border-slate-200'}`}>{l}</button>
            ))}
          </div>
          {form.method === 'card' ? (
            <div className="grid gap-3 sm:grid-cols-[1fr_110px_90px]">
              {field('card', `Número de tarjeta ${cardBrand(form.card) && '· ' + cardBrand(form.card)}`, { inputMode: 'numeric', placeholder: '4242 4242 4242 4242' })}
              {field('exp', 'Vence', { inputMode: 'numeric', placeholder: 'MM/AA' })}
              {field('cvv', 'CVV', { inputMode: 'numeric', placeholder: '123' })}
            </div>
          ) : (
            <p className="rounded-lg bg-slate-100 p-3 text-sm">Al confirmar te mostraremos los datos bancarios. Tu pedido se reserva por 24 horas.</p>
          )}
          <p className="text-xs text-slate-500">🔒 Pago en modo de prueba: no se realizan cobros reales.</p>
        </section>
      </div>

      <aside className="card h-fit space-y-3 p-5 lg:sticky lg:top-32">
        <p className="text-lg font-extrabold">Tu pedido</p>
        {cartItems.map(({ id, qty, product }) => (
          <div key={id} className="flex justify-between text-sm"><span>{qty} × {product.name}</span><span>{clp(product.price * qty)}</span></div>
        ))}
        <div className="flex gap-2 pt-2">
          <input className="input py-2 text-sm" placeholder="Cupón" value={coupon} onChange={(e) => setCoupon(e.target.value)} />
          <button type="button" className="btn-secondary px-4 py-2 text-sm" onClick={applyCoupon}>Aplicar</button>
        </div>
        {couponMsg && <p className={`text-xs font-semibold ${discountRate ? 'text-green-700' : 'text-inacap'}`}>{couponMsg}</p>}
        <hr />
        <div className="flex justify-between text-sm"><span>Subtotal</span><span>{clp(subtotal)}</span></div>
        {discount > 0 && <div className="flex justify-between text-sm text-green-700"><span>Descuento</span><span>−{clp(discount)}</span></div>}
        <div className="flex justify-between text-sm"><span>Envío</span><span>{zone ? (shipping ? clp(shipping) : 'Gratis') : 'Elige tu región'}</span></div>
        <div className="flex justify-between text-xl font-extrabold"><span>Total</span><span className="text-inacap">{clp(total)}</span></div>

        {status === 'declined' && (
          <p className="rounded-lg bg-inacap/10 p-3 text-sm font-semibold text-inacap">
            ✖ Pago rechazado por el banco. Revisa los datos o usa otra tarjeta. No se realizó ningún cobro.
          </p>
        )}
        <button className="btn-primary w-full" disabled={status === 'processing'}>
          {status === 'processing' ? '⏳ Procesando pago…' : `Pagar ${clp(total)}`}
        </button>
        <p className="text-center text-xs text-slate-500">↩️ Tienes 10 días para devoluciones</p>
      </aside>
    </form>
  )
}