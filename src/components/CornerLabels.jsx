import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const labelStyle = {
  position: 'fixed',
  zIndex: 50,
  color: '#ffffff',
  fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  fontWeight: 400,
  fontSize: '0.7rem',
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  pointerEvents: 'none',
  userSelect: 'none',
}

const labels = [
  { text: 'Menu',            style: { top: 20, left: 20 } },
  { text: 'Digital Dementia',style: { top: 20, right: 20 } },
  { text: 'About',           style: { bottom: 20, left: 20 } },
  { text: 'Books',           style: { bottom: 20, right: 20 } },
]

export default function CornerLabels() {
  const refs = useRef([])

  useEffect(() => {
    const els = refs.current
    if (!els.length) return

    gsap.to(els, {
      color: '#000000',
      scrollTrigger: {
        trigger: '.about-section',
        start: 'top bottom',
        end: 'top top',
        scrub: 2.5,
      },
    })
  }, [])

  return (
    <>
      {labels.map(({ text, style }, i) => (
        <span
          key={i}
          ref={el => refs.current[i] = el}
          style={{ ...labelStyle, ...style }}
        >
          {text}
        </span>
      ))}
    </>
  )
}
