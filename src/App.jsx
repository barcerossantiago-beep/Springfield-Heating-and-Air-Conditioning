import { useSmoothScroll } from './lib/useSmoothScroll'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Why from './components/Why'
import Stats from './components/Stats'
import Process from './components/Process'
import Work from './components/Work'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  useSmoothScroll()
  return (
    <div id="top" className="grain relative">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Why />
        <Stats />
        <Process />
        <Work />
        <Reviews />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
