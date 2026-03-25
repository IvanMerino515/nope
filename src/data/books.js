const AUTHORS = [
  'Elena Vásquez', 'Marcos Tirado', 'Lena Bjørk', 'Ana Ferreira',
  'Dani Ortiz', 'Siv Larsen', 'Carmen Alves', 'Iñaki Uribe',
  'Marta Solís', 'Óliver Navas',
]

const REVIEWS_POOL = [
  { user: 'M. R.', text: 'Una prosa que corta. Cada página, una herida necesaria.', stars: 5 },
  { user: 'P. L.', text: 'Lo leí de una sentada. No sé si lo recomendaría — me cambia algo.', stars: 4 },
  { user: 'J. F.', text: 'NOPE sabe lo que hace. Este libro no debería existir y, sin embargo, es imprescindible.', stars: 5 },
  { user: 'A. C.', text: 'Difícil, honesto, imprescindible.', stars: 4 },
  { user: 'T. M.', text: 'Pocas veces un libro me ha dejado tanto silencio.', stars: 5 },
  { user: 'R. B.', text: 'No es para todos. Y eso es exactamente lo que lo hace perfecto.', stars: 4 },
  { user: 'S. G.', text: 'Compacto como un puño. Te lo lanza a la cara.', stars: 5 },
  { user: 'L. V.', text: 'La escritura más precisa que he leído en años.', stars: 4 },
  { user: 'C. H.', text: 'Perturbador en el mejor sentido. No te suelta.', stars: 5 },
  { user: 'N. P.', text: 'Terminas y no sabes si aplaudir o quedarte quieto.', stars: 4 },
]

const FORMATS_POOL = [
  ['Tapa blanda', 'Ebook'],
  ['Tapa blanda'],
  ['Tapa dura', 'Tapa blanda', 'Ebook'],
  ['Ebook', 'Audiolibro'],
  ['Tapa blanda', 'Ebook', 'Audiolibro'],
]

const TITLES = [
  'SILENCIO', 'NORTE', 'CRUDO', 'LA PIEL DEL VACÍO', 'DESPUÉS DEL MURO',
  'ESPEJO ROTO', 'SIN NOMBRE', 'EL VACÍO BLANCO', 'MAREA', 'UMBRAL',
  'HUESO', 'CENIZA', 'FORMA', 'ABISMO', 'TRÁNSITO',
  'LA LUZ QUE CESA', 'NADA', 'FILO', 'DISTANCIA', 'HENDIDURA',
  'CUERPO', 'GRIETA', 'LATITUD', 'LENTO', 'EL PESO DEL AIRE',
  'VACÍO', 'RUPTURA', 'UMBRA', 'SÓLIDO', 'FRONTERA',
]

export const BOOKS = TITLES.map((title, i) => {
  const n       = String(i + 1).padStart(2, '0')
  const author  = AUTHORS[i % AUTHORS.length]
  const year    = 2019 + (i % 6)
  const pages   = 120 + ((i * 17) % 180)
  const price   = (14.9 + ((i * 1.3) % 10)).toFixed(2)
  const rating  = (3.8 + ((i * 0.13) % 1.2)).toFixed(1)
  const formats = FORMATS_POOL[i % FORMATS_POOL.length]
  const reviews = [
    REVIEWS_POOL[i % REVIEWS_POOL.length],
    REVIEWS_POOL[(i + 3) % REVIEWS_POOL.length],
  ]
  const available = i % 7 !== 0 // alguno bajo pedido

  return {
    n,
    title,
    author,
    publisher: 'NOPE Editorial',
    year,
    isbn: `978-84-${900000 + i * 137}-${i % 10}-${(i * 3) % 10}`,
    pages,
    language: 'Español',
    price,
    formats,
    available,
    rating: parseFloat(rating),
    reviewCount: 8 + (i % 14),
    reviews,
  }
})

export const BOOKS_BY_N = Object.fromEntries(BOOKS.map(b => [b.n, b]))
