export const clp = (n) => '$' + Math.round(n).toLocaleString('es-CL')

export const imgSrc = (file) => `${import.meta.env.BASE_URL}img/${file}`

// RUT chileno (módulo 11)
export function validRut(rut) {
  const clean = rut.replace(/[.\-\s]/g, '').toUpperCase()
  if (!/^\d{7,8}[0-9K]$/.test(clean)) return false
  const body = clean.slice(0, -1)
  let sum = 0, mul = 2
  for (let i = body.length - 1; i >= 0; i--) {
    sum += Number(body[i]) * mul
    mul = mul === 7 ? 2 : mul + 1
  }
  const res = 11 - (sum % 11)
  const dv = res === 11 ? '0' : res === 10 ? 'K' : String(res)
  return dv === clean.slice(-1)
}

export const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)

// Tarjeta (algoritmo de Luhn)
export function validCard(num) {
  const d = num.replace(/\s/g, '')
  if (!/^\d{16}$/.test(d)) return false
  let sum = 0
  for (let i = 0; i < 16; i++) {
    let n = Number(d[15 - i])
    if (i % 2 === 1) { n *= 2; if (n > 9) n -= 9 }
    sum += n
  }
  return sum % 10 === 0
}

export function cardBrand(num) {
  const d = num.replace(/\s/g, '')
  if (/^4/.test(d)) return 'Visa'
  if (/^5[1-5]/.test(d)) return 'Mastercard'
  return ''
}

export const formatCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
export const formatExp = (v) => v.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(?=\d)/, '$1/')

export function validExp(exp) {
  const m = exp.match(/^(\d{2})\/(\d{2})$/)
  if (!m) return false
  const month = Number(m[1]), year = 2000 + Number(m[2])
  if (month < 1 || month > 12) return false
  const now = new Date()
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1)
}