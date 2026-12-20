import Icon from './Icon.jsx'

export default function Install() {
  return (
    <section className="section container" id="install">
      <div className="section-head">
        <p className="eyebrow">Install</p>
        <h2>Up and running in a minute.</h2>
        <p className="section-sub">PasteUp is a native Mac app. Download a build, or compile it yourself from source.</p>
      </div>

      <div className="install-grid">
        <article className="card install-card">
          <span className="icon-tile tint-violet">
            <Icon name="clipboard" />
          </span>
          <h3>Download the app</h3>
          <p>
            Grab the latest build from GitHub Releases, unzip it, and drag <strong>PasteUp</strong> into your
            Applications folder.
          </p>
          <a className="btn btn-primary" href="https://github.com/rahulsahni849/pasteup/releases/latest">
            Download from GitHub Releases
            <Icon name="arrow" />
          </a>
          <ul className="check-list small">
            <li>
              <Icon name="check" />
              <span>macOS 13 Ventura or later</span>
            </li>
            <li>
              <Icon name="check" />
              <span>Auto-paste needs Accessibility permission in System Settings</span>
            </li>
            <li>
              <Icon name="check" />
              <span>Put it in Applications before enabling “Start at login”</span>
            </li>
          </ul>
          <p className="fineprint">
            Version 1.0.0 · Ad-hoc signed — if macOS blocks the first launch, right-click PasteUp.app → Open, or allow
            it in System Settings → Privacy &amp; Security.
          </p>
        </article>

        <article className="card install-card">
          <span className="icon-tile tint-teal">
            <Icon name="keyboard" />
          </span>
          <h3>Build from source</h3>
          <p>
            Clone the repo and run the bundle script to produce a signed <code>PasteUp.app</code> in <code>dist/</code>.
          </p>
          <pre
            className="codeblock"
            tabIndex={0}
            aria-label="Terminal commands to build PasteUp from source"
          >
            <code>{`git clone https://github.com/rahulsahni849/pasteup.git
cd pasteup
./scripts/bundle.sh
open dist/PasteUp.app`}</code>
          </pre>
          <ul className="check-list small">
            <li>
              <Icon name="check" />
              <span>Needs Xcode 16 or the Swift 6 toolchain</span>
            </li>
            <li>
              <Icon name="check" />
              <span>
                Run <code>swift test</code> to verify the build
              </span>
            </li>
          </ul>
        </article>
      </div>
    </section>
  )
}
