import { motion } from 'framer-motion';
import ArchDiagram from './ArchDiagram';
import AgentTrace from './agentic/AgentTrace';
import { Eyebrow, MaskedHeading } from './Reveal';
import useSpotlight from './useSpotlight';
import type { ArchEdge, ArchNode } from '../data/products';

const CAPABILITIES = [
  'RAG & HYBRID RETRIEVAL',
  'TOOL USE / FUNCTION CALLING',
  'MCP',
  'MULTI-AGENT ORCHESTRATION',
  'EVALS & GUARDRAILS',
  'CONTEXT ENGINEERING',
];

const AGENT_NODES: ArchNode[] = [
  { id: 'in', label: 'INGRESS', sublabel: 'doc · query · event', icon: 'file', x: 80, y: 60, w: 115, tone: 'blue' },
  { id: 'plan', label: 'PLANNER (LLM)', sublabel: 'decompose · route', icon: 'brain', x: 250, y: 60, w: 140, tone: 'accent' },
  { id: 'tools', label: 'TOOL LAYER', sublabel: 'function calling', icon: 'layers', x: 425, y: 60, w: 125, tone: 'blue' },
  { id: 'ocr', label: 'BANGLA OCR', sublabel: 'extract', icon: 'scan', x: 615, y: 26, w: 120, tone: 'blue' },
  { id: 'vec', label: 'VECTOR STORE', sublabel: 'BM25 + dense', icon: 'database', x: 620, y: 96, w: 130, tone: 'blue' },
  { id: 'db', label: 'DB / API', sublabel: 'reconcile', icon: 'cpu', x: 615, y: 166, w: 110, tone: 'blue' },
  { id: 'guard', label: 'GUARDRAILS & EVALS', sublabel: 'schema · thresholds', icon: 'shield', x: 425, y: 226, w: 170, tone: 'amber' },
  { id: 'res', label: 'RESPONSE', sublabel: 'grounded · cited', icon: 'message', x: 180, y: 226, w: 120, tone: 'accent' },
  { id: 'hum', label: 'HUMAN REVIEW', sublabel: 'escalation path', icon: 'user', x: 630, y: 250, w: 135, tone: 'amber' },
];

const AGENT_EDGES: ArchEdge[] = [
  { from: 'in', to: 'plan', tone: 'blue' },
  { from: 'plan', to: 'tools', tone: 'accent' },
  { from: 'tools', to: 'ocr', tone: 'blue' },
  { from: 'tools', to: 'vec', tone: 'blue' },
  { from: 'tools', to: 'db', tone: 'blue' },
  { from: 'tools', to: 'guard', tone: 'accent' },
  { from: 'guard', to: 'res', tone: 'accent' },
  { from: 'guard', to: 'hum', tone: 'amber' },
];

export default function AgenticSystems() {
  const spotlightRef = useSpotlight<HTMLDivElement>();

  return (
    <section className="py-24 md:py-32 relative z-10">
      <div ref={spotlightRef} className="max-w-[1400px] mx-auto px-5 md:px-10">

        <Eyebrow label="05 — AGENTIC SYSTEMS" className="mb-4" />

        <MaskedHeading
          lines={['LLMs that act,', 'not just answer.']}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Copy column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p className="font-sans text-[1.0625rem] text-text-secondary leading-[1.8] mb-8">
              Half my production systems are language systems: RAG over 13,000+ enterprise
              documents, document-processing agents that extract, validate, and reconcile
              without a human in the loop — until a guardrail decides one is needed.
            </p>

            <blockquote className="border-l-2 border-accent pl-5 py-1 mb-10">
              <p className="font-display text-xl md:text-2xl font-semibold text-text-primary leading-snug">
                Prompt engineering gets you to a demo.{' '}
                <span className="text-accent">Context engineering</span> gets you to production.
              </p>
            </blockquote>

            <div className="flex flex-wrap gap-2.5">
              {CAPABILITIES.map((cap) => (
                <span
                  key={cap}
                  className="px-3 py-1.5 rounded-md bg-bg-surface border border-border-subtle font-mono text-[0.6875rem] tracking-wider text-text-secondary hover:border-accent/50 hover:text-text-primary transition-colors cursor-default"
                >
                  {cap}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Trace column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <AgentTrace />
          </motion.div>
        </div>

        {/* Architecture (full-width) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="glass-card spotlight-card p-4 md:p-6"
        >
          <div className="flex items-center justify-between border-b border-border-subtle pb-3 mb-4 font-mono text-[0.6875rem] text-text-tertiary uppercase tracking-wider">
            <span>agent architecture</span>
            <span className="text-accent-dim">production shape</span>
          </div>
          <ArchDiagram
            nodes={AGENT_NODES}
            edges={AGENT_EDGES}
            viewBox="0 0 720 300"
            minWidthClass="min-w-[680px]"
          />
          <p className="mt-4 font-mono text-[0.6875rem] text-text-tertiary leading-relaxed">
            <span className="text-accent-dim">{'// '}</span>
            the shape behind the chalan agent, the RAG chatbot, and the translator pipeline
          </p>
        </motion.div>
      </div>
    </section>
  );
}
