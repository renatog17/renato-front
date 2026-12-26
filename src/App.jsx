import Header from './components/layout/Header'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Journey from './components/sections/Journey'
import Technologies from './components/sections/Technologies'
import Projects from './components/sections/Projects'
import Laboratory from './components/sections/Laboratory'
import Interests from './components/sections/Interests'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Journey />
        <Technologies />
        <Projects />
        <Laboratory />
        <Interests />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
