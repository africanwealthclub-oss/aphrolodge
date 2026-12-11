export default function Art({ tone = "navy", label, note, tall = false }) {
  return (
    <div className={`art art-${tone}${tall ? " tall" : ""}`} role="img" aria-label={label}>
      <span className="art-mark">AL</span>
      <span>
        <span className="art-label">{label}</span>
        {note && <span className="art-note">{note}</span>}
      </span>
    </div>
  );
}
