import './index.css'
import Logo from './components/Logo'
import CornerLabels from './components/CornerLabels'
import BookCarousel from './components/BookCarousel'
import AboutSection from './components/AboutSection'
import BooksSection from './components/BooksSection'

function App() {
  return (
    <div style={{ position: 'relative' }}>
      {/* Capa fija: carousel + ui */}
      <BookCarousel />
      <CornerLabels />

      {/* Logo animado via ScrollTrigger */}
      <Logo />

      {/* Sección 1: spacer para la zona terracota */}
      <div style={{ height: '100vh' }} />

      {/* Sección 2: about, tapa el carousel */}
      <AboutSection />

      {/* Sección 3: catálogo de libros */}
      <BooksSection />
    </div>
  )
}

export default App
