import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Logo() {
  const logoRef = useRef(null)

  useEffect(() => {
    const el = logoRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const initialPx  = Math.min(Math.max(96, window.innerWidth * 0.18), 320)
    const targetPx   = 42
    const targetScale = targetPx / initialPx

    gsap.set(el, {
      top: '50%',
      left: '50%',
      xPercent: -50,
      yPercent: -50,
      fontSize: initialPx,
      color: '#ffffff',
      scale: 1,
      transformOrigin: 'left top',
    })

    if (prefersReduced) return

    const vh = window.innerHeight

    // ── Animación 1: hero → about (centro → esquina inf → esquina sup izq)
    const tl1 = gsap.timeline({
      scrollTrigger: {
        trigger: '.about-section',
        start: 'top bottom',
        end: 'top top',
        scrub: 2.5,
      },
    })

    tl1.to(el, {
      top: vh - 60,
      left: 24,
      xPercent: 0,
      yPercent: 0,
      scale: targetScale,
      color: '#000000',
      ease: 'sine.inOut',
      duration: 0.65,
    })
    tl1.to(el, {
      top: 28,
      ease: 'sine.inOut',
      duration: 0.35,
    })

    // ── Animación 2: about → books (esquina sup izq → centro sup)
    // La posición centrada considera la escala aplicada con transformOrigin: left top
    // Se lee offsetWidth en onEnter para garantizar que el DOM ya tiene las medidas reales
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: '.books-section',
        start: 'top bottom',
        end: 'top top',
        scrub: 2.5,
      },
    })
    tl2.to(el, {
      left: () => window.innerWidth / 2 - (el.offsetWidth * targetScale) / 2,
      ease: 'sine.inOut',
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  return (
    <div
      ref={logoRef}
      style={{
        position: 'fixed',
        zIndex: 100,
        pointerEvents: 'none',
        userSelect: 'none',
        fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
        fontWeight: 900,
        letterSpacing: '-0.05em',
        lineHeight: 1,
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        WebkitBackfaceVisibility: 'hidden',
        backfaceVisibility: 'hidden',
      }}
    >
      NOPE
    </div>
  )
}
