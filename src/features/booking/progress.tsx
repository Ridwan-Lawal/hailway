export function Progress({ step }: { step: 1 | 2 | 3 }) {
  return (
    <ol aria-label="Booking progress" className="progress frame">
      {["Journey", "Vehicle", "Review"].map((name, i) => (
        <li key={name} aria-current={step === i + 1 ? "step" : undefined}>
          <span className="tabular-nums">0{i + 1}</span> {name}
        </li>
      ))}
    </ol>
  );
}
