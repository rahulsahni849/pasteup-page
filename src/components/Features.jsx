import Icon from './Icon.jsx'

const features = [
  {
    icon: 'layers',
    tint: 'tint-violet',
    title: 'Every kind of copy',
    body: 'Text, links, images, and files from any app. Copied files stay as path references and paste back as real file URLs — as long as they remain at their original location.',
  },
  {
    icon: 'search',
    tint: 'tint-teal',
    title: 'Search that keeps up',
    body: 'Start typing and history narrows instantly across content, source app, and file names. Pinned items always float to the top.',
  },
  {
    icon: 'zap',
    tint: 'tint-coral',
    title: 'Paste straight into place',
    body: 'With auto-paste on, choosing an item drops it right back into the app you came from. No permission? PasteUp copies it and hands you back, ready for ⌘V.',
  },
  {
    icon: 'keyboard',
    tint: 'tint-blue',
    title: 'Built for the keyboard',
    body: 'Arrows to move, ↵ to paste, ⌘P to pin, ⌘⌫ to delete, Esc to close. Hover for a full preview, or click the menu bar icon whenever you feel like using the mouse.',
  },
  {
    icon: 'lock',
    tint: 'tint-green',
    title: 'Private by design',
    body: 'History lives only on your Mac. No account, no cloud, no telemetry — and copies marked concealed by password managers are ignored automatically.',
  },
  {
    icon: 'clipboard',
    tint: 'tint-pink',
    title: 'Native all the way down',
    body: 'A lightweight menu bar app written in Swift and SwiftUI. Adjustable history size, start at login, first-launch setup, and a manual check for updates when you want one.',
  },
]

export default function Features() {
  return (
    <section className="section container" id="features">
      <div className="section-head">
        <p className="eyebrow">Features</p>
        <h2>
          Everything you copy,
          <br />
          one keystroke away.
        </h2>
        <p className="section-sub">
          PasteUp sits quietly in your menu bar and keeps a searchable trail of your clipboard — so the thing you copied
          five minutes ago (or last week) is never really gone.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <article className="card" key={feature.title}>
            <span className={`icon-tile ${feature.tint}`}>
              <Icon name={feature.icon} />
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
