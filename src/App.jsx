import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Testimonial from './components/Testimonial'
import Footer from './components/Footer'

import './styles/variables.css'
import './styles/global.css'
import './styles/layout.css'
import './styles/components.css'

function App() {
  return (
    <>
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonial />
      </main>
      <Footer />
    </>
  )
}

export default App
