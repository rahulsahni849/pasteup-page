const base = import.meta.env.BASE_URL

export default function Screenshots() {
  return (
    <section className="section container" id="screenshots">
      <div className="section-head">
        <p className="eyebrow">Screenshots</p>
        <h2>Take a look around.</h2>
      </div>
      <div className="shots">
        <figure className="shot">
          <img src={`${base}assets/panel.png`} alt="PasteUp clipboard history panel over the desktop" loading="lazy" />
          <figcaption>The history panel, one ⌥V away.</figcaption>
        </figure>
        <figure className="shot">
          <img src={`${base}assets/settings.png`} alt="PasteUp settings window" loading="lazy" />
          <figcaption>Shortcut, history size, auto-paste, and storage in one place.</figcaption>
        </figure>
      </div>
    </section>
  )
}
