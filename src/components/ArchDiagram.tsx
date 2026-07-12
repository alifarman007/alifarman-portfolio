import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  BarChart3,
  BrainCircuit,
  Cpu,
  Database,
  FileText,
  Layers,
  LayoutGrid,
  MessageSquare,
  ScanLine,
  Scissors,
  ShieldCheck,
  UserRound,
  Video,
  Wand2,
  type LucideIcon,
} from 'lucide-react';
import type { ArchEdge, ArchNode } from '../data/products';

const ICONS: Record<string, LucideIcon> = {
  video: Video,
  layers: Layers,
  cpu: Cpu,
  scan: ScanLine,
  chart: BarChart3,
  file: FileText,
  wand: Wand2,
  layout: LayoutGrid,
  brain: BrainCircuit,
  database: Database,
  scissors: Scissors,
  message: MessageSquare,
  shield: ShieldCheck,
  user: UserRound,
};

const TONES: Record<string, string> = {
  accent: '#06D6A0',
  blue: '#3B82F6',
  amber: '#F59E0B',
};

const NODE_H = 52;

interface ArchDiagramProps {
  nodes: ArchNode[];
  edges: ArchEdge[];
  viewBox?: string;
  className?: string;
  /** Tailwind min-width class for the inner svg (horizontal-scroll floor on mobile). */
  minWidthClass?: string;
}

export default function ArchDiagram({
  nodes,
  edges,
  viewBox = '0 0 560 250',
  className = '',
  minWidthClass = 'min-w-[520px]',
}: ArchDiagramProps) {
  const reduceMotion = useReducedMotion();
  // Signal-flow loops only run while the diagram is actually on screen.
  const { ref, inView } = useInView({ threshold: 0.15 });
  const animate = inView && !reduceMotion;
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div ref={ref} className={`overflow-x-auto hide-scrollbar ${className}`}>
      <svg viewBox={viewBox} className={`w-full ${minWidthClass}`} role="img" aria-label="System architecture diagram">
        {/* Edges (behind nodes) */}
        {edges.map((edge, i) => {
          const a = byId.get(edge.from);
          const b = byId.get(edge.to);
          if (!a || !b) return null;
          const color = TONES[edge.tone ?? 'accent'];
          return (
            <g key={`${edge.from}-${edge.to}`}>
              {!animate ? (
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth="1.2" strokeDasharray="4 6" strokeLinecap="round" opacity={0.4} />
              ) : (
                <>
                  <motion.line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={color}
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                    strokeLinecap="round"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5, strokeDashoffset: [0, -40] }}
                    transition={{
                      opacity: { duration: 0.5, delay: 0.2 + i * 0.12 },
                      strokeDashoffset: { duration: 2.6, repeat: Infinity, ease: 'linear' },
                    }}
                  />
                  <motion.circle
                    r="2.6"
                    fill={color}
                    cx={a.x}
                    cy={a.y}
                    initial={{ cx: a.x, cy: a.y, opacity: 0 }}
                    animate={{ cx: [a.x, b.x], cy: [a.y, b.y], opacity: [0, 1, 0] }}
                    transition={{ duration: 2.2 + i * 0.3, delay: 0.5 + i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node, i) => {
          const w = node.w ?? 130;
          const x = node.x - w / 2;
          const y = node.y - NODE_H / 2;
          const color = TONES[node.tone ?? 'accent'];
          const Icon = ICONS[node.icon] ?? Cpu;
          return (
            <motion.g
              key={node.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <rect x={x} y={y} width={w} height={NODE_H} rx="12" fill="rgba(10,14,26,0.82)" stroke={color} strokeOpacity="0.35" strokeWidth="1" />
              <svg x={x + 12} y={node.y - 8} width="16" height="16">
                <Icon size={16} color={color} strokeWidth={1.75} />
              </svg>
              <text x={x + 36} y={node.y - 2} fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="0.6" fill="#F1F5F9">
                {node.label}
              </text>
              {node.sublabel && (
                <text x={x + 36} y={node.y + 12} fontFamily="JetBrains Mono, monospace" fontSize="7.5" letterSpacing="0.4" fill="#64748B">
                  {node.sublabel}
                </text>
              )}
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
