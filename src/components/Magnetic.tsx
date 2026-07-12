import { motion, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';

/** Pointer-tracked magnetic hover. Desktop-only; inert on touch and under reduced motion. */
export default function Magnetic({
  children,
  className = '',
  range = 8,
}: {
  children: ReactNode;
  className?: string;
  range?: number;
}) {
  const reduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 180, damping: 18, mass: 0.2 });
  const y = useSpring(0, { stiffness: 180, damping: 18, mass: 0.2 });

  useEffect(() => {
    setCanHover(window.matchMedia('(hover: hover)').matches);
  }, []);

  const active = canHover && !reduceMotion;

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!active || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(Math.max(-range, Math.min(range, dx * 0.25)));
    y.set(Math.max(-range, Math.min(range, dy * 0.25)));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={active ? { x, y } : undefined}
      onPointerMove={active ? onPointerMove : undefined}
      onPointerLeave={active ? reset : undefined}
    >
      {children}
    </motion.div>
  );
}
