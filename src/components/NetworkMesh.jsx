import { motion } from 'framer-motion';

// Signature element: a constellation of connected nodes representing
// "intelligent digital solutions" — data points forming decisions.
const nodes = [
  { id: 'a', x: 80, y: 90, r: 5, delay: 0 },
  { id: 'b', x: 240, y: 40, r: 3.5, delay: 0.4 },
  { id: 'c', x: 360, y: 130, r: 6, delay: 0.2 },
  { id: 'd', x: 210, y: 210, r: 4, delay: 0.6 },
  { id: 'e', x: 420, y: 260, r: 3.5, delay: 0.1 },
  { id: 'f', x: 100, y: 260, r: 3, delay: 0.5 },
  { id: 'g', x: 320, y: 320, r: 5, delay: 0.3 },
  { id: 'h', x: 480, y: 90, r: 3, delay: 0.7 },
];

const edges = [
  ['a', 'b'], ['b', 'c'], ['c', 'h'], ['c', 'd'], ['d', 'f'],
  ['d', 'g'], ['g', 'e'], ['c', 'e'], ['a', 'f'],
];

const pos = Object.fromEntries(nodes.map((n) => [n.id, n]));

export default function NetworkMesh({ className = '' }) {
  return (
    <svg
      viewBox="0 0 520 380"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="meshLine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0.15" />
        </linearGradient>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#2563EB" />
        </radialGradient>
      </defs>

      {edges.map(([from, to], i) => {
        const a = pos[from];
        const b = pos[to];
        return (
          <motion.line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="url(#meshLine)"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.3 + i * 0.08, ease: 'easeInOut' }}
          />
        );
      })}

      {nodes.map((n) => (
        <motion.g
          key={n.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: n.delay }}
        >
          <motion.circle
            cx={n.x}
            cy={n.y}
            r={n.r + 8}
            fill="url(#nodeGlow)"
            opacity={0.12}
            animate={{ opacity: [0.08, 0.22, 0.08] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: n.delay }}
          />
          <circle cx={n.x} cy={n.y} r={n.r} fill="url(#nodeGlow)" />
        </motion.g>
      ))}
    </svg>
  );
}
