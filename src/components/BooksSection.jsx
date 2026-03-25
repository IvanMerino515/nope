import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BOOKS } from '../data/books'
import BookDetail from './BookDetail'

gsap.registerPlugin(ScrollTrigger)

const font = '"Helvetica Neue", Helvetica, Arial, sans-serif'

// Dividir en 3 columnas de 10
const COL_A = BOOKS.slice(0, 10)
const COL_B = BOOKS.slice(10, 20)
const COL_C = BOOKS.slice(20, 30)
const COLUMNS = [COL_A, COL_B, COL_C]

function BookItem({ book, onClick, itemRef }) {
  return (
    <div
      ref={itemRef}
      onClick={() => onClick(book)}
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: '0.75rem',
        padding: '0.55rem 0',
        borderTop: '1px solid #e0e0e0',
        opacity: 0,
        cursor: 'pointer',
      }}
      onMouseEnter={e => e.currentTarget.style.opacity = '0.5'}
      onMouseLeave={e => e.currentTarget.style.opacity = '1'}
    >
      <span style={{ fontFamily: font, fontWeight: 300, fontSize: 'clamp(0.6rem, 1vw, 0.7rem)', color: '#aaa', letterSpacing: '0.05em', flexShrink: 0 }}>
        {book.n}
      </span>
      <span style={{ fontFamily: font, fontWeight: 300, fontSize: 'clamp(0.75rem, 1.4vw, 1rem)', color: '#000', letterSpacing: '0.06em', textTransform: 'uppercase', lineHeight: 1.2 }}>
        {book.title}
      </span>
    </div>
  )
}

export default function BooksSection() {
  const sectionRef  = useRef(null)
  const listRef     = useRef(null)
  const detailRef   = useRef(null)
  const itemRefs    = useRef(COLUMNS.map(() => []))

  const [selectedBook, setSelectedBook] = useState(null)

  // ── Reveal animation (scroll-driven)
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    // Todos los items fila a fila
    const allItems = []
    for (let row = 0; row < 10; row++)
      for (let col = 0; col < 3; col++) {
        const el = itemRefs.current[col][row]
        if (el) allItems.push(el)
      }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=90%',
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
      },
    })

    allItems.forEach((el, i) => {
      tl.fromTo(el,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.05, ease: 'power2.out' },
        (i / allItems.length) * 0.88
      )
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  // ── Transición lista ↔ detalle
  useEffect(() => {
    const list   = listRef.current
    const detail = detailRef.current
    if (!list || !detail) return

    if (selectedBook) {
      // Lista sale hacia arriba
      gsap.to(list, { opacity: 0, y: -20, duration: 0.35, ease: 'power2.in', onComplete: () => { list.style.pointerEvents = 'none' } })
      // Detalle entra desde abajo
      gsap.fromTo(detail,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.5, delay: 0.25, ease: 'power3.out', onStart: () => { detail.style.pointerEvents = 'auto' } }
      )
    } else {
      // Detalle sale
      gsap.to(detail, { opacity: 0, y: 20, duration: 0.3, ease: 'power2.in', onComplete: () => { detail.style.pointerEvents = 'none' } })
      // Lista vuelve
      gsap.fromTo(list,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.45, delay: 0.2, ease: 'power2.out', onStart: () => { list.style.pointerEvents = 'auto' } }
      )
    }
  }, [selectedBook])

  const handleSelect = (book) => setSelectedBook(book)
  const handleClose  = () => setSelectedBook(null)

  return (
    <section
      ref={sectionRef}
      className="books-section"
      style={{ minHeight: '100vh', background: '#ffffff', position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', padding: '80px 3%' }}
    >
      {/* Lista de libros */}
      <div ref={listRef} style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0 5%' }}>
        {COLUMNS.map((col, ci) => (
          <div key={ci}>
            {col.map((book, ri) => (
              <BookItem
                key={book.n}
                book={book}
                onClick={handleSelect}
                itemRef={el => itemRefs.current[ci][ri] = el}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Ficha de producto */}
      <div
        ref={detailRef}
        style={{
          position: 'absolute',
          inset: 0,
          padding: '80px 3% 60px',
          opacity: 0,
          pointerEvents: 'none',
          background: '#ffffff',
          overflowY: 'auto',
        }}
      >
        {selectedBook && (
          <BookDetail book={selectedBook} onClose={handleClose} />
        )}
      </div>
    </section>
  )
}
