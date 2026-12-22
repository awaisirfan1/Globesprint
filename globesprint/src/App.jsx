import Header from "./Sections/Header"
import Hero from "./Sections/Hero"
import About from "./Sections/About"
import Services from "./Sections/Services"
import CtaOne from "./Sections/CtaOne"
import Packages from "./Sections/Packages"
import Features from "./Sections/Features"
import Footer from "./Sections/Footer"


const App = () => {
  return (
    <div id="home">
      <Header />
      <Hero />
      <About />
      <Services />
      <CtaOne />
      <Packages />
      <Features />
      <Footer />
    </div>
  )
}

export default App