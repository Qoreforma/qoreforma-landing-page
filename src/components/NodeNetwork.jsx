/* Decorative interconnected node / hexagon network for the hero */
export default function NodeNetwork({ className = "" }) {
  const nodes = [
    { id: "a", x: 200, y: 60 },
    { id: "b", x: 320, y: 130 },
    { id: "c", x: 110, y: 170 },
    { id: "d", x: 250, y: 230 },
    { id: "e", x: 360, y: 270 },
    { id: "f", x: 150, y: 300 },
    { id: "g", x: 290, y: 350 },
  ]
  const edges = [
    ["a", "b"],
    ["a", "c"],
    ["b", "d"],
    ["c", "d"],
    ["b", "e"],
    ["d", "g"],
    ["c", "f"],
    ["f", "g"],
    ["e", "g"],
    ["d", "e"],
  ]
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))

  return (
    <svg
      className={className}
      viewBox="0 0 420 400"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="nn-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgb(var(--accent-primary))" />
          <stop offset="100%" stopColor="rgb(var(--accent-secondary))" />
        </linearGradient>
      </defs>

      {edges.map(([from, to], i) => (
        <line
          key={i}
          x1={byId[from].x}
          y1={byId[from].y}
          x2={byId[to].x}
          y2={byId[to].y}
          stroke="url(#nn-edge)"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
      ))}

      {nodes.map((n, i) => (
        <g key={n.id}>
          <circle
            cx={n.x}
            cy={n.y}
            r="16"
            fill="rgb(var(--accent-primary) / 0.08)"
            stroke="rgb(var(--accent-secondary) / 0.5)"
            strokeWidth="1"
          />
          <circle
            cx={n.x}
            cy={n.y}
            r="4"
            fill="rgb(var(--accent-secondary))"
          >
            <animate
              attributeName="opacity"
              values="0.4;1;0.4"
              dur="3s"
              begin={`${i * 0.4}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}
    </svg>
  )
}
