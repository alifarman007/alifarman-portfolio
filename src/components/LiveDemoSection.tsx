import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

// The interactive demo (and everything it imports) stays out of the main
// bundle; it is only fetched when the section approaches the viewport.
// onnxruntime-web itself loads later still — on the Initialize click.
const LiveDemo = lazy(() => import('./LiveDemo'));

export default function LiveDemoSection() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '600px 0px' });

  return (
    <section id="demo" className="py-24 md:py-32 relative z-10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-4"
        >
          06 — LIVE DEMO
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-6"
        >
          Run my work.<br />Right here.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-sans text-[1.0625rem] text-text-secondary leading-relaxed max-w-2xl mb-12"
        >
          The same YOLOv8 optimization discipline I ship to Jetson devices, quantized to int8
          and running in your browser tab — no server, no upload, no tracking.
        </motion.p>

        <div ref={ref} className="min-h-[420px]">
          {inView && (
            <Suspense
              fallback={
                <div className="glass-card p-8 font-mono text-[0.8125rem] text-text-tertiary">
                  &gt; loading demo module…
                </div>
              }
            >
              <LiveDemo />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}
