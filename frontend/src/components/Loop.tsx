import Play from "./Play";

const STOPS = [
  { x: 180, y: 40, title: "Find", text: "The agent searches for roles that fit your resume." },
  { x: 320, y: 180, title: "Score", text: "Each role gets a score with matched and missing skills." },
  { x: 180, y: 320, title: "Draft", text: "A cover letter is written for the role you pick." },
  { x: 40, y: 180, title: "You decide", text: "Nothing is submitted until you approve it.", human: true },
];
const at = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Loop() {
  return (
    <section aria-labelledby="loop-title" className="mt-20">
      <h2 id="loop-title" className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Where the loop stops for you</h2>
      <Play className="mt-6">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <svg viewBox="-20 0 400 360" className="w-full max-w-sm mx-auto" aria-hidden="true">
            <path className="m-draw" style={{ animationDuration: "3s" }} pathLength={1} d="M180 40A140 140 0 1 1 179.9 40" fill="none" stroke="#0d5c6b" strokeWidth="3" />
            {STOPS.map((stop, i) => (
              <g key={stop.title} className="m-pop" style={at(i * 750)}>
                <circle cx={stop.x} cy={stop.y} r={stop.human ? 30 : 20} fill={stop.human ? "#f2b84b" : "#0d5c6b"} />
                <text x={stop.x} y={stop.y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={stop.human ? "#141a1c" : "#fff"}>{i + 1}</text>
              </g>
            ))}
            <text className="m-rise" style={at(3000)} x="180" y="186" textAnchor="middle" fontSize="17" fontWeight="700" fill="#141a1c">Waiting for approval</text>
          </svg>
          <ol className="space-y-3">
            {STOPS.map((stop, i) => (
              <li key={stop.title} className={`m-rise rounded-lg border p-4 ${stop.human ? "border-[#b9862b] bg-[#faf1db]" : "border-border-color bg-surface"}`} style={at(i * 750)}>
                <h3 className="font-semibold">{i + 1}. {stop.title}</h3>
                <p className="text-sm text-text-secondary">{stop.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Play>
    </section>
  );
}
