import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const paragraphs = [
  'NOPE nació del rechazo. Del rechazo a lo ornamental, a lo superfluo, a la narrativa que decora en lugar de construir. Somos una editorial fundada en Madrid con una sola convicción: los libros que importan no piden permiso.',
  'Publicamos literatura que incomoda. Prosa que ocupa el espacio exacto que necesita, ni más ni menos. Cada título es una decisión tomada contra la corriente, seleccionado porque resiste, porque permanece, porque dice algo que otros prefieren callar.',
  'Nuestro catálogo es pequeño por principio. No perseguimos el volumen sino la densidad. Creemos en el objeto libro como artefacto físico, en el papel como superficie de pensamiento, y en el silencio como parte integral del texto.',
]

const IMAGES = ['/bookstore.jpg', '/espacio1.jpg', '/espacio2.jpg']

// Posiciones finales: desktop vs mobile
const IMG_DESKTOP = [
  { left: '3%',  width: '30%', top:  64, height: '54vh' },
  { left: '34%', width: '31%', top:   0, height: '62vh' },
  { left: '67%', width: '28%', top:  90, height: '56vh' },
]
const IMG_MOBILE = [
  { left: '2%',  width: '31%', top: 36, height: '38vh' },
  { left: '34%', width: '31%', top:  0, height: '43vh' },
  { left: '67%', width: '30%', top: 50, height: '40vh' },
]

// Entry Y (vh) por breakpoint
const ENTRY_DESKTOP = [120, 95, 148]
const ENTRY_MOBILE  = [ 80, 65, 100]

// Posiciones intermedias fase 1 por breakpoint
const MID_DESKTOP = ['18vh', '-6vh', '32vh']
const MID_MOBILE  = ['12vh', '-3vh', '20vh']

export default function AboutSection() {
  const sectionRef = useRef(null)
  const imgRefs    = useRef([])
  const textRef    = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const imgs    = imgRefs.current
    if (!section || imgs.length < 3) return

    const mobile   = window.innerWidth < 768
    const entryY   = mobile ? ENTRY_MOBILE  : ENTRY_DESKTOP
    const midY     = mobile ? MID_MOBILE    : MID_DESKTOP
    const rotations = [-2, 0, 1.5]

    imgs.forEach((el, i) => {
      gsap.set(el, { y: `${entryY[i]}vh`, rotation: rotations[i] })
    })
    gsap.set(textRef.current, { y: '20vh', opacity: 0 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=280%',
        pin: true,
        scrub: 1.8,
        anticipatePin: 1,
      },
    })

    // Fase 1 (0→0.5): velocidades distintas, desalineadas
    imgs.forEach((el, i) => {
      tl.to(el, { y: midY[i], ease: 'none', duration: 0.5 }, 0)
    })

    // Fase 2 (0.5→1.0): aterrizaje + texto
    imgs.forEach((el, i) => {
      tl.to(el, { y: 0, rotation: 0, ease: 'power3.out', duration: 0.5 }, 0.5)
    })
    tl.to(textRef.current, { y: 0, opacity: 1, ease: 'power2.out', duration: 0.45 }, 0.6)

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  const mobile  = typeof window !== 'undefined' && window.innerWidth < 768
  const imgPos  = mobile ? IMG_MOBILE : IMG_DESKTOP

  return (
    <section
      ref={sectionRef}
      className="about-section"
      style={{ height: '100vh', background: '#ffffff', position: 'relative', zIndex: 10, overflow: 'hidden' }}
    >
      {imgPos.map((pos, i) => (
        <div
          key={i}
          ref={el => imgRefs.current[i] = el}
          style={{
            position: 'absolute',
            left: pos.left,
            width: pos.width,
            top: pos.top,
            height: pos.height,
            overflow: 'hidden',
            willChange: 'transform',
            zIndex: i === 1 ? 3 : 2,
          }}
        >
          <img
            src={IMAGES[i]}
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
          />
        </div>
      ))}

      {/* Texto — 3 columnas bajo las imágenes */}
      <div
        ref={textRef}
        style={{
          position: 'absolute',
          bottom: mobile ? '10vh' : '8vh',
          left: 0,
          right: 0,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: mobile ? '2vw' : '4vw',
          padding: mobile ? '0 2%' : '0 3%',
          willChange: 'transform',
          zIndex: 10,
        }}
      >
        {paragraphs.map((text, i) => (
          <p
            key={i}
            style={{
              fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
              fontWeight: 300,
              fontSize: mobile ? '0.62rem' : '0.85rem',
              lineHeight: 1.65,
              letterSpacing: '0.01em',
              color: '#000000',
              margin: 0,
            }}
          >
            {text}
          </p>
        ))}
      </div>
    </section>
  )
}
