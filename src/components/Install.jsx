import Icon from './Icon.jsx'
import { APP_DOWNLOAD_URL, APP_VERSION, RELEASE_NOTES_URL } from '../config.js'

export default function Install() {
  return (
    <section className="section container" id="install">
      <div className="section-head">
        <p className="eyebrow">Install</p>
        <h2>Up and running in a minute.</h2>
        <p className="section-sub">
          PasteUp is a native Mac app. Download the DMG, drag it into Applications, and press ⌥V.
        </p>
      </div>

      <div className="install-grid">
        <article className="card install-card">
          <span className="icon-tile tint-violet">
            <Icon name="clipboard" />
          </span>
          <h3>Download the app</h3>
          <p>
            Open the disk image and drag <strong>PasteUp</strong> onto the Applications shortcut.
          </p>
          <a className="btn btn-primary" href={APP_DOWNLOAD_URL}>
            <Icon name="download" />
            <span>Download for macOS</span>
          </a>
          <ul className="check-list small">
            <li>
              <Icon name="check" />
              <span>macOS 13 Ventura or later · Apple silicon</span>
            </li>
            <li>
              <Icon name="check" />
              <span>Version {APP_VERSION} · DMG installer</span>
            </li>
            <li>
              <Icon name="check" />
              <span>
                Currently ad-hoc signed — if macOS blocks the first launch, right-click PasteUp.app → Open (Developer ID
                notarization coming next)
              </span>
            </li>
          </ul>
          <p className="fineprint">
            <a href={RELEASE_NOTES_URL}>Read the {APP_VERSION} release notes →</a>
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
              <span>Keep PasteUp.app in Applications before turning on Start at login</span>
            </li>
            <li>
              <Icon name="check" />
              <span>
                History never leaves your Mac — it lives in <code>~/Library/Application Support/PasteUp</code>
              </span>
            </li>
            <li>
              <Icon name="check" />
              <span>Menu bar → Check for Updates… when you want to see if a newer release is out</span>
            </li>
          </ul>
        </article>
      </div>
    </section>
  )
}
