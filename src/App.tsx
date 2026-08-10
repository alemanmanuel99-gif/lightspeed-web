import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Services from './components/Services/Services'
import Portfolio from './components/Portfolio/Portfolio'
import Process from './components/Process/Process'
import Testimonials from './components/Testimonials/Testimonials'
import About from './components/About/About'
/*import Contact from './components/Contact/Contact'*/
import Footer from './components/Footer/Footer'
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton'
import './App.css'

function App() {
  return (
    <div className="app">
      <div className="app__vignette" />
      <Header />
      <Hero />
      <Services />
      <Portfolio />
      <Process />
      <Testimonials />
      <About />
      {/* <Contact /> */}
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App