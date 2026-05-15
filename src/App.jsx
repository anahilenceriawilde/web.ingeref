import Navbar   from './components/Navbar.jsx'
import Hero     from './components/Hero.jsx'
import Services from './components/Services.jsx'
import About    from './components/About.jsx'
import Brands   from './components/Brands.jsx'
import Clients  from './components/Clients.jsx'
import Social   from './components/Social.jsx'
import CTA      from './components/CTA.jsx'
import Footer   from './components/Footer.jsx'
import WAButton from './components/WAButton.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Brands />
        <Clients />
        <Social />
        <CTA />
      </main>
      <Footer />
      <WAButton />
    </>
  )
}
