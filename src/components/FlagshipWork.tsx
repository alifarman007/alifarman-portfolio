import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import ArchDiagram from './ArchDiagram';
import { Eyebrow, MaskedHeading } from './Reveal';
import useSpotlight from './useSpotlight';
import { products } from '../data/products';

/** Spring tilt clamped to 3.5deg — flagship diagrams only, desktop only. */
function TiltCard({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(0, { stiffness: 160, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 160, damping: 20 });

  useEffect(() => {
    setCanHover(window.matchMedia('(hover: hover)').matches);
  }, []);

  const active = canHover && !reduceMotion;

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!active || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotateX.set(Math.max(-3.5, Math.min(3.5, -py * 7)));
    rotateY.set(Math.max(-3.5, Math.min(3.5, px * 7)));
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={active ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      onPointerMove={active ? onPointerMove : undefined}
      onPointerLeave={active ? reset : undefined}
    >
      {children}
    </motion.div>
  );
}

export default function FlagshipWork() {
  const flagships = products.filter((p) => p.flagship && p.caseStudy);
  const rowsRef = useSpotlight<HTMLDivElement>();

  return (
    <section className="py-24 md:py-32 relative z-10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">

        <Eyebrow label="01 — SELECTED WORK" className="mb-4" />

        <MaskedHeading
          lines={['Three systems,', 'end to end.']}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-20"
        />

        <div ref={rowsRef} className="flex flex-col gap-24 md:gap-32">
          {flagships.map((product, i) => {
            const cs = product.caseStudy!;
            const flip = i % 2 === 1;
            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
              >
                {/* Text column */}
                <div className={flip ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="font-mono text-[0.6875rem] tracking-wider uppercase text-accent border border-accent/30 bg-accent/10 rounded-full px-3 py-1">
                      {product.category}
                    </span>
                    {product.client && (
                      <span className="font-mono text-[0.6875rem] tracking-wider uppercase text-amber">
                        {product.client}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-semibold text-text-primary mb-4">
                    {product.title}
                  </h3>

                  <p className="font-sans text-[1rem] text-text-secondary leading-relaxed mb-6">
                    {cs.problem}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {cs.constraints.map((c) => (
                      <li key={c} className="flex items-start gap-2.5 font-mono text-[0.75rem] text-text-tertiary leading-relaxed">
                        <span className="text-accent mt-0.5 shrink-0">▸</span>
                        {c}
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-2 mb-8 border-l-2 border-border-subtle pl-4">
                    {cs.decisions.map((d) => (
                      <p key={d.choice} className="font-mono text-[0.75rem] leading-relaxed text-text-tertiary">
                        <span className="text-accent-dim">{'// '}</span>
                        chose <span className="text-text-primary">{d.choice}</span> over {d.over} — {d.because}
                      </p>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 mb-8">
                    {cs.impact.map((m) => (
                      <div key={m.label} className="rounded-lg border border-border-subtle bg-bg-elevated/60 px-4 py-2.5">
                        <div className="font-display text-xl font-bold text-accent leading-none mb-1">{m.value}</div>
                        <div className="font-sans text-[0.6875rem] text-text-tertiary uppercase tracking-wider">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#products"
                    className="link-underline inline-flex items-center gap-2 font-sans text-[0.875rem] font-medium text-accent hover:text-accent-glow transition-colors"
                  >
                    View in all systems <ArrowDown size={15} />
                  </a>
                </div>

                {/* Diagram column */}
                <div className={flip ? 'lg:order-1' : ''}>
                  <TiltCard>
                    <div className="glass-card spotlight-card p-4 md:p-6">
                      <div className="flex items-center justify-between border-b border-border-subtle pb-3 mb-4 font-mono text-[0.6875rem] text-text-tertiary uppercase tracking-wider">
                        <span>architecture</span>
                        <span className="text-accent-dim">NDA-safe</span>
                      </div>
                      <ArchDiagram nodes={cs.architecture.nodes} edges={cs.architecture.edges} />
                    </div>
                  </TiltCard>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
