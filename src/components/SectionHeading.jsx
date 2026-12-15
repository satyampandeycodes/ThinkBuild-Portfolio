export default function SectionHeading({ index, label, title, note }) {
  return (
    <div className="section-head">
      <p className="section-label mono">
        <span className="section-label-index">{index}</span>
        <span>{label}</span>
      </p>
      <h2 className="section-title">{title}</h2>
      {note ? <p className="section-note">{note}</p> : null}
    </div>
  );
}
