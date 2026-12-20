import IconSprite from './components/IconSprite.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ShortcutStrip from './components/ShortcutStrip.jsx'
import Features from './components/Features.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Privacy from './components/Privacy.jsx'
import Install from './components/Install.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
// Screenshots are opt-in: add images to public/assets/, then uncomment this import and the <Screenshots /> below.
// import Screenshots from './components/Screenshots.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <IconSprite />
      <Header />
      <main id="main">
        <Hero />
        <ShortcutStrip />
        <Features />
        <HowItWorks />
        <Privacy />
        {/* <Screenshots /> */}
        <Install />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
