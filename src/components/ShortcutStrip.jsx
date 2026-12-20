const shortcuts = [
  { keys: ['⌥', 'V'], label: 'Open PasteUp' },
  { keys: ['↑', '↓'], label: 'Navigate' },
  { keys: ['↵'], label: 'Paste' },
  { keys: ['⌘', 'P'], label: 'Pin' },
  { keys: ['⌘', '⌫'], label: 'Delete' },
  { keys: ['Esc'], label: 'Close' },
]

export default function ShortcutStrip() {
  return (
    <section className="shortcut-strip" aria-label="Keyboard shortcuts">
      <ul className="shortcuts container">
        {shortcuts.map((shortcut) => (
          <li key={shortcut.label}>
            <span className="keys">
              {shortcut.keys.map((key) => (
                <kbd key={key}>{key}</kbd>
              ))}
            </span>{' '}
            {shortcut.label}
          </li>
        ))}
      </ul>
    </section>
  )
}
