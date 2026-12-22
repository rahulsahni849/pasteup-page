import Icon from './Icon.jsx'
import { APP_DOWNLOAD_URL } from '../config.js'

const base = import.meta.env.BASE_URL

export default function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero-copy">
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
          <a className="btn btn-primary" href={APP_DOWNLOAD_URL}>
            <Icon name="download" />
            <span>Download for macOS</span>
          </a>
          <a className="btn btn-secondary" href="#how-it-works">
            See how it works
          </a>
        </div>
        <ul className="hero-meta">
          <li>macOS 13 or later</li>
          <li>Native Swift &amp; SwiftUI</li>
          <li>Local-first · no telemetry</li>
        </ul>
      </div>

      <div className="hero-visual">
        <div className="keyfloat" aria-hidden="true">
          <kbd>⌥</kbd>
          <kbd>V</kbd>
        </div>
        <img
          className="hero-screenshot"
          src={`${base}assets/overview.png`}
          width="466"
          height="566"
          alt="PasteUp clipboard history panel showing text, images, links, PDF, video, audio, markdown, and folder items"
          decoding="async"
        />
      </div>
    </section>
  )
}
