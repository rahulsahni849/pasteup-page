import Icon from './Icon.jsx'

const rows = [
  {
    type: 'text',
    pinned: true,
    selected: true,
    text: 'Standup notes: ship PasteUp 1.0 on Friday · review onboarding flow · refresh App Store screenshots',
    meta: '12m ago · Notes',
  },
  {
    type: 'image',
    thumb: 'thumb-sunset',
    text: 'Image · 1280×800',
    meta: 'Just now · Preview',
  },
  {
    type: 'link',
    text: 'https://developer.apple.com/design/human-interface-guidelines/',
    meta: '3m ago · Safari',
  },
  {
    type: 'file',
    text: 'Q4-roadmap.pdf',
    meta: '7m ago · 2.5 MB · Finder',
  },
  {
    type: 'image',
    thumb: 'thumb-brand',
    text: 'brand-assets.png',
    meta: '19m ago · 399 KB · Finder',
  },
  {
    type: 'text',
    text: 'git rebase -i origin/main',
    meta: '36m ago · Visual Studio Code',
  },
  {
    type: 'text',
    text: "Hi Sam, thanks for the quick turnaround — the updated copy looks great. I'll send over the final assets this afternoon.",
    meta: '1h ago · Mail',
  },
]

const typeIcons = {
  text: 'text',
  link: 'link',
  file: 'file',
}

function PanelRow({ row }) {
  return (
    <div className={`pm-row${row.selected ? ' is-selected' : ''}`}>
      {row.type === 'image' ? (
        <span className={`pm-thumb ${row.thumb}`} aria-hidden="true" />
      ) : (
        <span className="pm-icon">
          <Icon name={typeIcons[row.type]} />
        </span>
      )}
      <div className="pm-body">
        <p className={`pm-text${row.type === 'link' ? ' pm-link' : ''}`}>{row.text}</p>
        <p className="pm-meta">
          {row.pinned && <Icon name="pin" className="ic pm-pinmini" />}
          {row.meta}
        </p>
      </div>
      <span className={`pm-pinbtn${row.pinned ? ' is-pinned' : ''}`}>
        <Icon name="pin" />
      </span>
    </div>
  )
}

export default function PanelMock() {
  return (
    <div
      className="panel-mock"
      role="img"
      aria-label="The PasteUp history panel showing a pinned note, an image, a link, a PDF, a copied image file, a code snippet, and an email draft."
    >
      <div className="pm-search">
        <Icon name="search" />
        <span className="pm-placeholder">Search clipboard history</span>
        <Icon name="sliders" />
      </div>
      <div className="pm-divider" />
      <div className="pm-list">
        {rows.map((row) => (
          <PanelRow key={row.text} row={row} />
        ))}
      </div>
      <div className="pm-divider" />
      <div className="pm-footer">
        <span>↑↓ Navigate · ⌘P Pin · ⌘⌫ Delete</span>
        <span>↵ Paste</span>
      </div>
    </div>
  )
}
