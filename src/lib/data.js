// Para usar fotos reales: deja la imagen en public/img/ y escribe solo el nombre en "img" (ej: 'ps5.jpg')
export const PRODUCTS = [
  { id: 'ps5-slim', name: 'PlayStation 5 Slim', category: 'Consolas', platform: 'PlayStation', price: 499990, stock: 4, img: '', emoji: '🎮',
    benefit: 'Juega en 4K con cargas casi instantáneas gracias a su SSD ultrarrápido.',
    includes: ['Consola PS5 Slim 1 TB', 'Control DualSense', 'Cable HDMI y de poder'] },
  { id: 'switch-oled', name: 'Nintendo Switch OLED', category: 'Consolas', platform: 'Nintendo', price: 379990, stock: 7, img: '', emoji: '🕹️',
    benefit: 'Juega en la tele o en cualquier parte con una pantalla OLED de 7" más brillante.',
    includes: ['Consola Switch OLED', '2 Joy-Con', 'Base con puerto LAN'] },
  { id: 'xbox-series-s', name: 'Xbox Series S', category: 'Consolas', platform: 'Xbox', price: 329990, stock: 3, img: '', emoji: '🟩',
    benefit: 'La consola de nueva generación más compacta, ideal para empezar con Game Pass.',
    includes: ['Consola Xbox Series S 512 GB', 'Control inalámbrico', 'Cable HDMI'] },
  { id: 'spiderman-2', name: "Marvel's Spider-Man 2", category: 'Juegos', platform: 'PlayStation', price: 49990, stock: 12, img: '', emoji: '🕷️',
    benefit: 'Una aventura de mundo abierto en Nueva York con dos protagonistas jugables.',
    includes: ['Juego físico para PS5', 'Idioma: español latino'] },
  { id: 'zelda-totk', name: 'Zelda: Tears of the Kingdom', category: 'Juegos', platform: 'Nintendo', price: 54990, stock: 2, img: '', emoji: '🗡️',
    benefit: 'Explora Hyrule por tierra y cielo, y construye tus propias soluciones a cada desafío.',
    includes: ['Juego físico para Nintendo Switch', 'Textos en español'] },
  { id: 'forza-5', name: 'Forza Horizon 5', category: 'Juegos', platform: 'Xbox', price: 39990, stock: 9, img: '', emoji: '🏎️',
    benefit: 'Más de 500 autos en un México de mundo abierto, perfecto para jugar en familia.',
    includes: ['Juego físico para Xbox One / Series X|S', 'Textos en español'] },
  { id: 'dualsense', name: 'Control DualSense', category: 'Accesorios', platform: 'PlayStation', price: 69990, stock: 15, img: '', emoji: '🎛️',
    benefit: 'Siente cada impacto con vibración háptica y gatillos adaptativos.',
    includes: ['Control DualSense blanco', 'Cable USB-C'] },
  { id: 'pro-controller', name: 'Pro Controller Switch', category: 'Accesorios', platform: 'Nintendo', price: 64990, stock: 5, img: '', emoji: '🎯',
    benefit: 'Más cómodo que los Joy-Con para sesiones largas, con 40 horas de batería.',
    includes: ['Pro Controller', 'Cable USB-C'] },
  { id: 'headset-xbox', name: 'Audífonos Inalámbricos Xbox', category: 'Accesorios', platform: 'Xbox', price: 89990, stock: 6, img: '', emoji: '🎧',
    benefit: 'Escucha a tus rivales antes de que te vean, con audio espacial y micrófono con cancelación de ruido.',
    includes: ['Audífonos inalámbricos', 'Cable USB-C'] },
]

export const CATEGORIES = ['Consolas', 'Juegos', 'Accesorios']
export const PLATFORMS = ['PlayStation', 'Nintendo', 'Xbox']

export const REVIEWS = {
  default: [
    { name: 'Camila R.', stars: 5, text: 'Llegó en 2 días y bien embalado.' },
    { name: 'Diego M.', stars: 4, text: 'Tal cual la descripción. La info de compatibilidad me sirvió mucho.' },
  ],
}

// Zonas de envío (transparencia: costo y plazo visibles antes de pagar)
export const SHIPPING_ZONES = [
  { id: 'rm', label: 'Región Metropolitana', cost: 3990, days: '1 a 2 días hábiles' },
  { id: 'centro', label: 'Zona Centro (Valparaíso a Biobío)', cost: 5990, days: '2 a 4 días hábiles' },
  { id: 'norte', label: 'Zona Norte (Arica a Coquimbo)', cost: 7990, days: '3 a 5 días hábiles' },
  { id: 'sur', label: 'Zona Sur (Ñuble a Los Lagos)', cost: 6990, days: '3 a 5 días hábiles' },
  { id: 'austral', label: 'Zona Austral (Aysén y Magallanes)', cost: 9990, days: '5 a 7 días hábiles' },
]
export const FREE_SHIPPING_FROM = 100000

export const COUPONS = { BIENVENIDA10: 0.1 }