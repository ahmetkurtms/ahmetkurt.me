// Splits text into letters that ripple upward one after another on hover.
// Only transforms move, so the layout never shifts.
export default function WaveText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`wave ${className}`} aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden="true" style={{ "--i": i } as React.CSSProperties}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}
