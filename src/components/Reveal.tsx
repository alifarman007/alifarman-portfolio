import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Section heading with a per-line mask reveal (translate-up inside overflow-hidden). */
export function MaskedHeading({ lines, className = '' }: { lines: ReactNode[]; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <h2 className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={reduceMotion ? false : { y: '110%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.6, delay: i * 0.06, ease: [0.33, 1, 0.68, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}

/** Section eyebrow with a short accent rule that scales in beside the label. */
export function Eyebrow({ label, className = '' }: { label: string; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className={`flex items-center gap-3 font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase ${className}`}>
      <motion.span
        aria-hidden
        className="h-px w-7 bg-accent origin-left"
        initial={reduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: 'easeOut' }}
      />
      <motion.span
        initial={reduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.1 }}
      >
        {label}
      </motion.span>
    </div>
  );
}
