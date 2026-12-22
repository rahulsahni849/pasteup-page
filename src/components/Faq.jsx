const faqs = [
  {
    question: 'Does PasteUp need an internet connection?',
    answer:
      'Not for everyday use. Clipboard capture, search, pin, paste, and storage all happen on your Mac with no account and no telemetry. The only optional network use is Check for Updates… (menu bar or About), which asks GitHub for the latest release when you click it.',
  },
  {
    question: 'Why does auto-paste ask for Accessibility permission?',
    answer:
      'macOS only lets an app press ⌘V in another app if it has Accessibility access. Grant it in System Settings → Privacy & Security → Accessibility and PasteUp can paste for you. Without it, PasteUp copies the item and returns you to your app so you can press ⌘V yourself.',
  },
  {
    question: 'What does PasteUp save, and where?',
    answer: (
      <>
        History lives in <code>~/Library/Application Support/PasteUp/</code>: <code>history.json</code> for the item
        list and <code>images/</code> for copied images. Files and folders are stored as path, name, and size only —
        PasteUp never copies file contents into its data folder, so originals must stay put to paste from history. Use
        Settings → Storage → Reveal in Finder, or Clear All History to wipe everything.
      </>
    ),
  },
  {
    question: 'What kinds of content are supported?',
    answer:
      "Text, links, images, and files — including screenshots and media copied in Finder, WhatsApp, and similar apps. Rich-text formatting and colors aren't recorded, and files paste back as files rather than as inline images.",
  },
  {
    question: 'Will it record passwords from my password manager?',
    answer:
      'No. PasteUp skips clipboard content marked concealed, transient, or auto-generated — the conventions password managers use to keep secrets private — and you can pause monitoring from the menu bar at any time.',
  },
  {
    question: 'Can I change the shortcut or history size?',
    answer:
      'Yes. Pick ⌥V, ⌥⌘V, ⌃⌥V, or ⇧⌘V in Settings, and keep between 20 and 2000 items (200 by default). Pinned items are never trimmed.',
  },
]

export default function Faq() {
  return (
    <section className="section container" id="faq">
      <div className="section-head">
        <p className="eyebrow">FAQ</p>
        <h2>Good questions, quick answers.</h2>
      </div>

      <div className="faq">
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
