import { SHIPPING_ZONES, FREE_SHIPPING_FROM } from '../lib/data.js'
import { clp } from '../lib/utils.js'

export default function Policies() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-extrabold">Envíos y devoluciones</h1>

      <section className="card p-5">
        <h2 className="mb-3 text-xl font-bold">🚚 Envíos a todo Chile</h2>
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left"><th className="py-2">Zona</th><th>Costo</th><th>Plazo</th></tr></thead>
          <tbody>
            {SHIPPING_ZONES.map((z) => (
              <tr key={z.id} className="border-b last:border-0"><td className="py-2">{z.label}</td><td>{clp(z.cost)}</td><td>{z.days}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-sm font-semibold text-green-700">Envío gratis en compras sobre {clp(FREE_SHIPPING_FROM)}.</p>
      </section>

      <section className="card space-y-2 p-5 text-sm">
        <h2 className="text-xl font-bold">↩️ Devoluciones</h2>
        <p>Tienes <b>10 días</b> desde que recibes tu pedido para devolverlo.</p>
        <ul className="ml-5 list-disc space-y-1">
          <li>Consolas y accesorios: en su caja original y con todos sus accesorios.</li>
          <li>Juegos físicos: sellados. Si vienen con falla, los cambiamos aunque estén abiertos.</li>
          <li>Te devolvemos el dinero al mismo medio de pago en un máximo de 5 días hábiles.</li>
        </ul>
      </section>

      <section className="card space-y-2 p-5 text-sm">
        <h2 className="text-xl font-bold">🔒 Pagos seguros</h2>
        <p>El sitio usa HTTPS y no guardamos los datos de tu tarjeta. Aceptamos tarjeta de crédito, débito y transferencia bancaria.</p>
      </section>
    </div>
  )
}