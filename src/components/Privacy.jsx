import Icon from './Icon.jsx'

const promises = [
  'No account, no cloud sync, no telemetry',
  'No network access — everything is processed on-device',
  'Password-manager copies marked concealed or transient are skipped',
  'Stored locally as plain JSON and image/file snapshots',
  'Pause monitoring from the menu bar, or clear all history in Settings',
]

export default function Privacy() {
  return (
    <section className="section container" id="privacy">
      <div className="privacy-card">
        <div className="privacy-copy">
          <span className="icon-tile tint-green">
            <Icon name="shield" />
          </span>
          <p className="eyebrow">Privacy</p>
          <h2>Your clipboard stays yours.</h2>
          <p className="section-sub">
            Your clipboard is one of the most personal things on your Mac. PasteUp was built so it never leaves the
            machine it was copied on.
          </p>
          <p className="path-chip">
            <Icon name="lock" />
            <code>~/Library/Application&nbsp;Support/PasteUp</code>
          </p>
        </div>
        <ul className="check-list">
          {promises.map((promise) => (
            <li key={promise}>
              <Icon name="check" />
              <span>{promise}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
