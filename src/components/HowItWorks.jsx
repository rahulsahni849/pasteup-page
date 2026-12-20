const steps = [
  {
    number: '01',
    title: 'Copy like you always do',
    body: 'Grab text, a link, a screenshot, or a file in Finder. PasteUp catches it in the background and keeps the newest copies in order.',
    keys: ['⌘', 'C'],
  },
  {
    number: '02',
    title: 'Press ⌥V anywhere',
    body: "The history panel floats over whatever you're working in. Type to search, or arrow through recent copies.",
    keys: ['⌥', 'V'],
  },
  {
    number: '03',
    title: 'Paste it back',
    body: 'Hit ↵ and PasteUp returns you to your app with the item pasted in — text, image, or whole file.',
    keys: ['↵'],
  },
]

export default function HowItWorks() {
  return (
    <section className="section container" id="how-it-works">
      <div className="section-head">
        <p className="eyebrow">How it works</p>
        <h2>Copy. Press ⌥V. Paste.</h2>
        <p className="section-sub">Three moves, no window juggling, no “where did that snippet go?”</p>
      </div>

      <div className="steps">
        {steps.map((step) => (
          <article className="step" key={step.number}>
            <span className="step-num" aria-hidden="true">
              {step.number}
            </span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            <div className="step-keys" aria-hidden="true">
              {step.keys.map((key) => (
                <kbd key={key}>{key}</kbd>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
