import { Link, useParams } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { clp } from '../lib/utils.js'

export default function Confirmation() {
  const { orderId } = useParams()
  const { orders } = useStore()
  const order = orders.find((o) => o.id === orderId)

  if (!order) return <p className="card p-8 text-center">Pedido no encontrado. <Link to="/" className="text-inacap underline">Volver al inicio</Link></p>

  const isTransfer = order.status !== 'Pagado'

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="card p-8 text-center">
        <p className="text-6xl">{isTransfer ? '🕒' : '✅'}</p>
        <h1 className="mt-3 text-3xl font-extrabold">{isTransfer ? '¡Pedido reservado!' : '¡Compra confirmada!'}</h1>
        <p className="mt-2 text-slate-600">Pedido <b className="text-inacap">#{order.id}</b> · {new Date(order.date).toLocaleString('es-CL')}</p>
        <p className="mt-1 text-slate-600">Llega a {order.customer.zone} en {order.customer.days}.</p>
      </div>

      {isTransfer && (
        <div className="card space-y-1 p-5 text-sm">
          <p className="font-bold">🏦 Datos para transferir {clp(order.total)}</p>
          <p>Banco: Banco Demo · Cuenta corriente 00-000-00000-0</p>
          <p>Titular: NivelUp Games SpA (demo)</p>
          <p>Envía el comprobante indicando el pedido #{order.id}.</p>
        </div>
      )}

      <div className="card space-y-2 p-5">
        <p className="text-lg font-bold">Resumen</p>
        {order.items.map((i) => (
          <div key={i.id} className="flex justify-between text-sm"><span>{i.qty} × {i.name}</span><span>{clp(i.price * i.qty)}</span></div>
        ))}
        <hr />
        {order.discount > 0 && <div className="flex justify-between text-sm text-green-700"><span>Descuento</span><span>−{clp(order.discount)}</span></div>}
        <div className="flex justify-between text-sm"><span>Envío</span><span>{order.shipping ? clp(order.shipping) : 'Gratis'}</span></div>
        <div className="flex justify-between text-lg font-extrabold"><span>Total</span><span>{clp(order.total)}</span></div>
        <p className="text-sm text-slate-500">Pago: {order.method} · Estado: <b>{order.status}</b></p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 text-xs text-slate-600">
          📧 Correo enviado a <b>{order.customer.email}</b>
        </div>
        <div className="space-y-2 p-5 text-sm">
          <p className="font-bold">Asunto: Tu pedido #{order.id} en NivelUp Games</p>
          <p>Hola {order.customer.name.split(' ')[0]}, ¡gracias por tu compra! Recibimos tu pedido por {clp(order.total)} y lo enviaremos a {order.customer.address}.</p>
          <p>Si algo no es lo que esperabas, tienes 10 días para devolverlo.</p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button className="btn-secondary" onClick={() => window.print()}>🧾 Imprimir boleta</button>
        <Link to="/catalogo" className="btn-primary">Seguir comprando</Link>
      </div>
    </div>
  )
}