import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label="PasteUp — back to top">
            <Logo id="logoGradFooter" />
            <span>PasteUp</span>
          </a>
          <p>
            Clipboard History for macOS.
            <br />
            Paste anything back.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <a href="#features">Features</a>
          <a href="#privacy">Privacy</a>
          <a href="#install">Install</a>
          <a href="#faq">FAQ</a>
          <a href="https://github.com/rahulsahni849/pasteup">GitHub</a>
          <a href="https://github.com/rahulsahni849/pasteup/releases">Releases</a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 PasteUp. Made for macOS.</span>
        <span>Native Swift &amp; SwiftUI · This page sets no cookies and loads no trackers.</span>
      </div>
    </footer>
  )
}
