/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import CursorGlow from './components/CursorGlow';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import MetricsBar from './components/MetricsBar';
import FlagshipWork from './components/FlagshipWork';
import LiveDemoSection from './components/LiveDemoSection';
import Footer from './components/Footer';

// Below-fold sections load as separate chunks when they approach the viewport.
// The wrapper div permanently owns the anchor id, so #links and the navbar
// observer work before the section's code has loaded.
const About = lazy(() => import('./components/About'));
const Experience = lazy(() => import('./components/Experience'));
const Products = lazy(() => import('./components/Products'));
const TechStack = lazy(() => import('./components/TechStack'));
const Publications = lazy(() => import('./components/Publications'));
const Clients = lazy(() => import('./components/Clients'));
const Blog = lazy(() => import('./components/Blog'));
const Contact = lazy(() => import('./components/Contact'));

function LazyMount({ id, minHeight, children }: { id?: string; minHeight: number; children: ReactNode }) {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '900px 0px' });
  return (
    <div ref={ref} id={id} style={inView ? undefined : { minHeight }}>
      {inView ? <Suspense fallback={null}>{children}</Suspense> : null}
    </div>
  );
}

export default function App() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // Reduced motion: fall back to native scroll (anchor jumps still work).
    if (reduceMotion) return;

    const lenis = new Lenis();
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.length < 2) return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      e.preventDefault();
      const navHeight = (document.querySelector('header')?.offsetHeight ?? 72) + 8;
      lenis.scrollTo(target, {
        offset: -navHeight,
        onComplete: () => {
          // Lazy-mounted sections can shift layout mid-scroll; correct any drift.
          const drift = target.getBoundingClientRect().top - navHeight;
          if (Math.abs(drift) > 24) lenis.scrollTo(target, { offset: -navHeight, duration: 0.35 });
        },
      });
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary font-sans selection:bg-accent/30 selection:text-accent-glow relative">
      <div className="grain pointer-events-none z-[100]"></div>
      <div className="fixed inset-0 dot-grid pointer-events-none z-0"></div>
      
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      
      <main className="relative z-10 flex flex-col">
        <Hero />
        <MetricsBar />
        <FlagshipWork />
        <LazyMount id="about" minHeight={900}><About /></LazyMount>
        <LazyMount id="experience" minHeight={1500}><Experience /></LazyMount>
        <LazyMount id="products" minHeight={2000}><Products /></LazyMount>
        <LazyMount id="skills" minHeight={900}><TechStack /></LazyMount>
        <LiveDemoSection />
        <LazyMount id="publications" minHeight={600}><Publications /></LazyMount>
        <LazyMount minHeight={400}><Clients /></LazyMount>
        <LazyMount id="blog" minHeight={700}><Blog /></LazyMount>
        <LazyMount id="contact" minHeight={800}><Contact /></LazyMount>
      </main>

      <Footer />
    </div>
  );
}
