const base = import.meta.env.BASE_URL

export default function Screenshots() {
  return (
    <section className="section container" id="screenshots">
      <div className="section-head">
        <p className="eyebrow">Screenshot</p>
        <h2>Everything you copy, in one glance.</h2>
        <p className="section-sub">
          Text, links, images, PDFs, videos, audio clips, Markdown files, and folders — organized and searchable with
          one shortcut.
        </p>
      </div>
      <div className="shots shots-single">
        <figure className="shot">
          <img
            src={`${base}assets/overview.png`}
            width="466"
            height="566"
            alt="PasteUp clipboard history panel showing text, images, links, PDF, video, audio, markdown, and folder items"
            loading="lazy"
          />
          <figcaption>The real history panel, one ⌥V away.</figcaption>
        </figure>
      </div>
    </section>
  )
}
