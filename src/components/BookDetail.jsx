import { useState } from 'react'

const font = '"Helvetica Neue", Helvetica, Arial, sans-serif'

function Stars({ rating }) {
  return (
    <span style={{ letterSpacing: '0.1em', fontSize: '0.85rem' }}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} style={{ color: i <= Math.round(rating) ? '#000' : '#ccc' }}>★</span>
      ))}
    </span>
  )
}

function Row({ label, value }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      padding: '0.5rem 0',
      borderBottom: '1px solid #e8e8e8',
    }}>
      <span style={{ fontFamily: font, fontWeight: 300, fontSize: '0.72rem', color: '#999', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        {label}
      </span>
      <span style={{ fontFamily: font, fontWeight: 300, fontSize: '0.82rem', color: '#000', textAlign: 'right', maxWidth: '60%' }}>
        {value}
      </span>
    </div>
  )
}

export default function BookDetail({ book, onClose }) {
  const [selectedFormat, setSelectedFormat] = useState(book.formats[0])
  const [added, setAdded] = useState(false)
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div style={{ fontFamily: font, width: '100%' }}>

      {/* Back */}
      <button
        onClick={onClose}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: font, fontWeight: 300, fontSize: '0.7rem',
          letterSpacing: '0.15em', textTransform: 'uppercase',
          color: '#999', padding: 0, marginBottom: '2.5rem',
          display: 'flex', alignItems: 'center', gap: '0.4rem',
        }}
      >
        ← Catálogo
      </button>

      {/* Título grande */}
      <h1 style={{
        fontFamily: font, fontWeight: 900, fontSize: mobile ? 'clamp(1.6rem, 8vw, 2.4rem)' : 'clamp(2rem, 6vw, 4.5rem)',
        letterSpacing: '-0.04em', lineHeight: 1, color: '#000',
        margin: '0 0 0.3rem',
        textTransform: 'uppercase',
      }}>
        {book.title}
      </h1>
      <p style={{
        fontFamily: font, fontWeight: 300, fontSize: '0.85rem',
        color: '#666', margin: '0 0 2rem', letterSpacing: '0.05em',
      }}>
        {book.author} · {book.publisher} · {book.year}
      </p>

      <div style={{ height: '1px', background: '#000', marginBottom: '2rem' }} />

      {/* Grid: info + compra */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: mobile ? '1fr' : 'minmax(0,1fr) minmax(0,1.6fr)',
        gap: mobile ? '1.5rem' : '4vw',
        marginBottom: '2.5rem',
      }}>

        {/* Columna izquierda — info básica */}
        <div>
          <p style={{ fontFamily: font, fontWeight: 300, fontSize: '0.65rem', letterSpacing: '0.15em', color: '#aaa', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Información
          </p>
          <Row label="ISBN"      value={book.isbn} />
          <Row label="Páginas"   value={book.pages} />
          <Row label="Idioma"    value={book.language} />
          <Row label="Año"       value={book.year} />
        </div>

        {/* Columna derecha — compra */}
        <div>
          {/* Precio */}
          <p style={{ fontFamily: font, fontWeight: 900, fontSize: mobile ? '1.6rem' : 'clamp(1.6rem, 4vw, 2.4rem)', letterSpacing: '-0.03em', color: '#000', margin: '0 0 1.2rem' }}>
            {book.price} €
          </p>

          {/* Formatos */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.2rem' }}>
            {book.formats.map(f => (
              <button
                key={f}
                onClick={() => setSelectedFormat(f)}
                style={{
                  fontFamily: font, fontWeight: 300, fontSize: '0.7rem',
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  padding: '0.4rem 0.9rem', cursor: 'pointer',
                  border: selectedFormat === f ? '1px solid #000' : '1px solid #ccc',
                  background: selectedFormat === f ? '#000' : 'transparent',
                  color: selectedFormat === f ? '#fff' : '#000',
                  transition: 'all 0.15s ease',
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Disponibilidad */}
          <p style={{
            fontFamily: font, fontWeight: 300, fontSize: '0.7rem',
            letterSpacing: '0.12em', textTransform: 'uppercase',
            color: book.available ? '#3a7a3a' : '#c07000',
            marginBottom: '1rem',
          }}>
            {book.available ? '● En stock' : '○ Bajo pedido — 5-7 días'}
          </p>

          {/* Botón añadir */}
          <button
            onClick={handleAdd}
            style={{
              width: '100%', padding: '0.9rem 1rem',
              fontFamily: font, fontWeight: 400, fontSize: '0.75rem',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              background: added ? '#3a7a3a' : '#000', color: '#fff',
              border: 'none', cursor: 'pointer',
              transition: 'background 0.2s ease',
            }}
          >
            {added ? '✓ Añadido' : 'Añadir al carrito'}
          </button>

          {/* Envío */}
          <p style={{ fontFamily: font, fontWeight: 300, fontSize: '0.68rem', color: '#999', margin: '0.7rem 0 0.3rem', letterSpacing: '0.04em' }}>
            Envío gratuito en pedidos superiores a 30 €
          </p>
          <p style={{ fontFamily: font, fontWeight: 300, fontSize: '0.68rem', color: '#999', margin: 0, letterSpacing: '0.04em' }}>
            Recogida disponible en tienda · Madrid
          </p>
        </div>
      </div>

      <div style={{ height: '1px', background: '#e8e8e8', marginBottom: '2rem' }} />

      {/* Reseñas */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
          <Stars rating={book.rating} />
          <span style={{ fontFamily: font, fontWeight: 300, fontSize: '0.82rem', color: '#000' }}>
            {book.rating} / 5
          </span>
          <span style={{ fontFamily: font, fontWeight: 300, fontSize: '0.72rem', color: '#aaa', letterSpacing: '0.05em' }}>
            {book.reviewCount} reseñas
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: '1rem' }}>
          {book.reviews.map((r, i) => (
            <div key={i} style={{ borderTop: '1px solid #e8e8e8', paddingTop: '0.8rem' }}>
              <p style={{ fontFamily: font, fontWeight: 300, fontSize: '0.8rem', color: '#000', lineHeight: 1.6, margin: '0 0 0.4rem', fontStyle: 'italic' }}>
                {r.text}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Stars rating={r.stars} />
                <span style={{ fontFamily: font, fontWeight: 300, fontSize: '0.65rem', color: '#aaa', letterSpacing: '0.08em' }}>
                  — {r.user}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
