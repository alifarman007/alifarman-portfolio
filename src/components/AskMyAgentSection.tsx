import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Eyebrow, MaskedHeading } from './Reveal';

// The interactive agent panel is its own chunk; the corpus and provider
// probe load later still — on the first user interaction.
const AskMyAgent = lazy(() => import('./agentic/AskMyAgent'));

export default function AskMyAgentSection() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '600px 0px' });

  return (
    <section id="agent" className="py-24 md:py-32 relative z-10 bg-bg-void/30">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <Eyebrow label="08 — ASK MY AGENT" className="mb-4" />

        <MaskedHeading
          lines={['Ask my agent', 'about my work.']}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-sans text-[1.0625rem] text-text-secondary leading-relaxed max-w-2xl mb-12"
        >
          A real RAG pipeline over this portfolio — retrieval, citations, and guardrails included.
        </motion.p>

        <div ref={ref} className="min-h-[420px] max-w-[860px]">
          {inView && (
            <Suspense
              fallback={
                <div className="glass-card p-8 font-mono text-[0.8125rem] text-text-tertiary">
                  &gt; loading agent module…
                </div>
              }
            >
              <AskMyAgent />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}
