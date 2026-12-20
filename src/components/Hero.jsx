import Icon from './Icon.jsx'
import PanelMock from './PanelMock.jsx'

export default function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Clipboard History for macOS
        </p>
        <h1>
          Paste anything
          <br />
          <span className="grad">back.</span>
        </h1>
        <p className="lede">
          PasteUp remembers everything you copy — text, links, images, and files — and puts any of it back on the page
          with a single keystroke.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="https://github.com/rahulsahni849/pasteup/releases/latest">
            <Icon name="clipboard" />
            Download for macOS
          </a>
          <a className="btn btn-secondary" href="https://github.com/rahulsahni849/pasteup">
            View on GitHub
            <Icon name="arrow" />
          </a>
        </div>
        <ul className="hero-meta">
          <li>macOS 13 or later</li>
          <li>Native Swift &amp; SwiftUI</li>
          <li>Local &amp; offline</li>
        </ul>
      </div>

      <div className="hero-visual">
        <div className="keyfloat" aria-hidden="true">
          <kbd>⌥</kbd>
          <kbd>V</kbd>
        </div>
        <PanelMock />
      </div>
    </section>
  )
}
