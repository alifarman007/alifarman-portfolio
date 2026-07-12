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
import LiveDemoSection from './components/LiveDemoSection';
import AskMyAgentSection from './components/AskMyAgentSection';
import Footer from './components/Footer';

// Below-fold sections load as separate chunks when they approach the viewport.
// The wrapper div permanently owns the anchor id, so #links and the navbar
// observer work before the section's code has loaded.
const FlagshipWork = lazy(() => import('./components/FlagshipWork'));
const About = lazy(() => import('./components/About'));
const Experience = lazy(() => import('./components/Experience'));
const Products = lazy(() => import('./components/Products'));
const AgenticSystems = lazy(() => import('./components/AgenticSystems'));
const TechStack = lazy(() => import('./components/TechStack'));
const Publications = lazy(() => import('./components/Publications'));
const Clients = lazy(() => import('./components/Clients'));
const Blog = lazy(() => import('./components/Blog'));
const Contact = lazy(() => import('./components/Contact'));

/** Direct /#hash loads jump before lazy sections mount; keep re-aligning
 *  until the layout beneath the target settles. */
function useInitialHashCorrection() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      // getElementById: arbitrary hashes (OAuth tokens etc.) would make
      // querySelector throw on every tick.
      const target = document.getElementById(hash.slice(1));
      if (!target) {
        window.clearInterval(timer);
        return;
      }
      const navHeight = (document.querySelector('header')?.offsetHeight ?? 72) + 8;
      const delta = target.getBoundingClientRect().top - navHeight;
      if (Math.abs(delta) > 4) window.scrollBy(0, delta);
      else if (attempts >= 4) window.clearInterval(timer);
      if (attempts >= 14) window.clearInterval(timer);
    }, 300);
    return () => window.clearInterval(timer);
  }, []);
}

function LazyMount({ id, minHeight, children }: { id?: string; minHeight: number; children: ReactNode }) {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '900px 0px' });
  // The fallback keeps the placeholder height while the chunk downloads, so
  // slow networks don't collapse the page and cascade-mount every section.
  return (
    <div ref={ref} id={id} style={inView ? undefined : { minHeight }}>
      {inView ? <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense> : null}
    </div>
  );
}

export default function App() {
  const reduceMotion = useReducedMotion();
  useInitialHashCorrection();

  useEffect(() => {
    // Reduced motion: native scroll, but anchor jumps still need drift
    // correction because lazy sections mount and shift layout mid-jump.
    if (reduceMotion) {
      const onClick = (e: MouseEvent) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const anchor = (e.target as Element | null)?.closest?.('a[href^="#"]');
        if (!anchor) return;
        const href = anchor.getAttribute('href');
        if (!href || href.length < 2) return;
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        e.preventDefault();
        const navHeight = (document.querySelector('header')?.offsetHeight ?? 72) + 8;
        const jump = () => window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - navHeight);
        jump();
        window.setTimeout(jump, 500);
        window.setTimeout(jump, 1100);
      };
      document.addEventListener('click', onClick);
      return () => document.removeEventListener('click', onClick);
    }

    const lenis = new Lenis();
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.length < 2) return;
      const target = document.getElementById(href.slice(1));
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
      <div className="aurora aurora-a" aria-hidden></div>
      <div className="aurora aurora-b" aria-hidden></div>

      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      
      <main className="relative z-10 flex flex-col">
        <Hero />
        <MetricsBar />
        <LazyMount id="work" minHeight={2400}><FlagshipWork /></LazyMount>
        <LazyMount id="about" minHeight={900}><About /></LazyMount>
        <LazyMount id="experience" minHeight={1500}><Experience /></LazyMount>
        <LazyMount id="products" minHeight={2000}><Products /></LazyMount>
        <LazyMount id="agentic" minHeight={1300}><AgenticSystems /></LazyMount>
        <LazyMount id="skills" minHeight={900}><TechStack /></LazyMount>
        <LiveDemoSection />
        <AskMyAgentSection />
        <LazyMount id="publications" minHeight={600}><Publications /></LazyMount>
        <LazyMount minHeight={400}><Clients /></LazyMount>
        <LazyMount id="blog" minHeight={700}><Blog /></LazyMount>
        <LazyMount id="contact" minHeight={800}><Contact /></LazyMount>
      </main>

      <Footer />
    </div>
  );
}
