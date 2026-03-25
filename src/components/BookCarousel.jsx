import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const COLUMNS = [
  {
    titles: [
      'SILENCIO',
      'NORTE',
      'CRUDO',
      'LA PIEL DEL VACÍO',
      'DESPUÉS DEL MURO',
      'ESPEJO ROTO',
      'SIN NOMBRE',
      'EL VACÍO BLANCO',
      'MAREA',
      'UMBRAL',
    ],
    speed: 22,
    steps: 60,
    fontSize: 'clamp(13px, 3.5vw, 24px)',
  },
  {
    titles: [
      'HUESO',
      'CENIZA',
      'FORMA',
      'ABISMO',
      'TRÁNSITO',
      'LA LUZ QUE CESA',
      'NADA',
      'FILO',
      'DISTANCIA',
      'HENDIDURA',
    ],
    speed: 15,
    steps: 40,
    fontSize: 'clamp(13px, 3.5vw, 24px)',
  },
  {
    titles: [
      'CUERPO',
      'GRIETA',
      'LATITUD',
      'LENTO',
      'EL PESO DEL AIRE',
      'VACÍO',
      'RUPTURA',
      'UMBRA',
      'SÓLIDO',
      'FRONTERA',
    ],
    speed: 30,
    steps: 80,
    fontSize: 'clamp(13px, 3.5vw, 24px)',
  },
]

function Column({ titles, speed, steps, fontSize }) {
  const wrapperRef = useRef(null)
  const tweenRef = useRef(null)

  // Repeat enough to overflow viewport, then duplicate for seamless loop
  const repeated = Array.from({ length: 8 }, () => titles).flat()
  const doubled = [...repeated, ...repeated]

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const el = wrapperRef.current
    if (!el) return

    tweenRef.current = gsap.to(el, {
      y: '-50%',
      duration: speed,
      ease: `steps(${steps})`,
      repeat: -1,
    })

    return () => {
      tweenRef.current?.kill()
    }
  }, [speed])

  return (
    <div
      ref={wrapperRef}
      style={{
        display: 'flex',
        flexDirection: 'column',
        willChange: 'transform',
      }}
    >
      {doubled.map((title, i) => (
        <div
          key={i}
          style={{
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            fontWeight: 300,
            fontSize,
            color: '#000000',
            textTransform: 'uppercase',
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            padding: '0.15em 0',
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </div>
      ))}
    </div>
  )
}

export default function BookCarousel() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        overflow: 'hidden',
        gap: '2vw',
        padding: '0 3vw',
        transform: 'translateZ(0)',
        WebkitTransform: 'translateZ(0)',
      }}
    >
      {COLUMNS.map((col, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            overflow: 'hidden',
            height: '100%',
          }}
        >
          <Column {...col} />
        </div>
      ))}
    </div>
  )
}
