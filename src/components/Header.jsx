import Icon from './Icon.jsx'
import Logo from './Logo.jsx'

export default function Header() {
  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Primary">
        <a className="brand" href="#top" aria-label="PasteUp — back to top">
          <Logo id="logoGrad" />
          <span>PasteUp</span>
        </a>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#privacy">Privacy</a>
          <a href="#install">Install</a>
          <a href="#faq">FAQ</a>
        </div>
        <a className="btn btn-quiet btn-small nav-cta" href="https://github.com/rahulsahni849/pasteup">
          <Icon name="github" />
          GitHub
        </a>
      </nav>
    </header>
  )
}
