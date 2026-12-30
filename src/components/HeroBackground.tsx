import { motion, useReducedMotion } from 'framer-motion';

const NODES = [
  { id: 'n1', x: 8, y: 22, r: 2.5, delay: 0 },
  { id: 'n2', x: 24, y: 14, r: 2, delay: 0.8 },
  { id: 'n3', x: 38, y: 34, r: 2.5, delay: 1.4 },
  { id: 'n4', x: 18, y: 58, r: 2, delay: 0.4 },
  { id: 'n5', x: 52, y: 18, r: 2, delay: 1.9 },
  { id: 'n6', x: 68, y: 28, r: 2.5, delay: 1.1 },
  { id: 'n7', x: 84, y: 16, r: 2, delay: 0.2 },
  { id: 'n8', x: 92, y: 46, r: 2.5, delay: 1.6 },
  { id: 'n9', x: 74, y: 72, r: 2, delay: 0.9 },
  { id: 'n10', x: 46, y: 78, r: 2, delay: 1.3 },
  { id: 'n11', x: 12, y: 82, r: 2.5, delay: 0.6 },
  { id: 'n12', x: 60, y: 54, r: 1.8, delay: 2.1 },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [0, 3],
  [2, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [5, 11],
  [11, 8],
  [11, 9],
  [3, 10],
  [2, 11],
  [9, 10],
];

const BINARY_COLUMNS = [
  { left: '4%', top: '12%', text: '01101001' },
  { left: '34%', top: '8%', text: 'ETL::RUN' },
  { left: '58%', top: '84%', text: '10110100' },
  { left: '89%', top: '68%', text: 'SQL::OK' },
];

export function HeroBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle architectural grid */}
      <div className="bg-data-grid absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_25%,transparent_100%)]" />

      {/* Restrained ambient lighting */}
      <div className="absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-[#3B82F6]/[0.08] blur-[110px]" />
      <div className="absolute right-0 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[#22D3EE]/[0.06] blur-[110px]" />

      {/* Connected node network */}
      <svg
        className="absolute inset-0 h-full w-full opacity-55"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Flowing faint data path lines */}
        <motion.path
          d="M -4 62 Q 24 44, 48 60 T 104 42"
          fill="none"
          stroke="url(#edgeGrad)"
          strokeWidth="0.18"
          strokeDasharray="2.5 2.5"
          animate={
            prefersReducedMotion ? undefined : { strokeDashoffset: [0, -20] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M -4 28 Q 30 38, 60 22 T 104 32"
          fill="none"
          stroke="url(#edgeGrad)"
          strokeWidth="0.15"
          strokeDasharray="1.8 3"
          animate={
            prefersReducedMotion ? undefined : { strokeDashoffset: [0, 18] }
          }
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        />

        {/* Node connections */}
        {EDGES.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
            stroke="#23334D"
            strokeWidth="0.16"
            strokeOpacity="0.85"
          />
        ))}

        {/* Small data nodes */}
        {NODES.map((node, i) => (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r * 0.28}
              fill={i % 2 === 0 ? '#3B82F6' : '#22D3EE'}
              opacity="0.35"
            />
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={node.r * 0.14}
              fill={i % 2 === 0 ? '#60A5FA' : '#22D3EE'}
              animate={
                prefersReducedMotion
                  ? { opacity: 0.55 }
                  : { opacity: [0.3, 0.9, 0.3] }
              }
              transition={{
                duration: 4.5,
                delay: node.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </g>
        ))}
      </svg>

      {/* Very subtle monospace / binary pattern hints */}
      <div className="hidden lg:block">
        {BINARY_COLUMNS.map((item) => (
          <span
            key={item.text}
            className="absolute font-mono text-[10px] tracking-[0.26em] text-[#94A3B8]/[0.12] select-none"
            style={{ left: item.left, top: item.top }}
          >
            {item.text}
          </span>
        ))}
      </div>

      {/* Bottom fade into secondary section */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080D1A] to-transparent" />
    </div>
  );
}
