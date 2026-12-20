import Icon from './Icon.jsx'
import { APP_DOWNLOAD_URL, RELEASE_NOTES_URL } from '../config.js'

export default function Install() {
  return (
    <section className="section container" id="install">
      <div className="section-head">
        <p className="eyebrow">Install</p>
        <h2>Up and running in a minute.</h2>
        <p className="section-sub">
          PasteUp is a native Mac app. Download the latest build, drop it in Applications, and press ⌥V.
        </p>
      </div>

      <div className="install-grid">
        <article className="card install-card">
          <span className="icon-tile tint-violet">
            <Icon name="clipboard" />
          </span>
          <h3>Download the app</h3>
          <p>
            Grab the latest build, unzip it, and drag <strong>PasteUp</strong> into your Applications folder.
          </p>
          <a className="btn btn-primary" href={APP_DOWNLOAD_URL}>
            Download PasteUp for macOS
            <Icon name="arrow" />
          </a>
          <ul className="check-list small">
            <li>
              <Icon name="check" />
              <span>macOS 13 Ventura or later · Apple silicon</span>
            </li>
            <li>
              <Icon name="check" />
              <span>Version 1.0.0 · 211 KB zip</span>
            </li>
            <li>
              <Icon name="check" />
              <span>Ad-hoc signed — right-click PasteUp.app → Open if macOS blocks the first launch</span>
            </li>
          </ul>
          <p className="fineprint">
            <a href={RELEASE_NOTES_URL}>Read the 1.0.0 release notes →</a>
          </p>
        </article>

        <article className="card install-card">
          <span className="icon-tile tint-teal">
            <Icon name="keyboard" />
          </span>
          <h3>After you install</h3>
          <p>PasteUp lives in your menu bar. A few quick tips to get the most out of it:</p>
          <ul className="check-list small">
            <li>
              <Icon name="check" />
              <span>
                Press <code>⌥V</code> anywhere to open history; type to search, <code>↑</code>/<code>↓</code> to pick,{' '}
                <code>↵</code> to paste
              </span>
            </li>
            <li>
              <Icon name="check" />
              <span>Auto-paste needs Accessibility permission — PasteUp asks when you turn it on in Settings</span>
            </li>
            <li>
              <Icon name="check" />
              <span>Move PasteUp.app to Applications before turning on Start at login</span>
            </li>
            <li>
              <Icon name="check" />
              <span>
                History never leaves your Mac — it lives in <code>~/Library/Application Support/PasteUp</code>
              </span>
            </li>
          </ul>
        </article>
      </div>
    </section>
  )
}
