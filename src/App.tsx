/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import CursorGlow from './components/CursorGlow';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import MetricsBar from './components/MetricsBar';
import FlagshipWork from './components/FlagshipWork';
import About from './components/About';
import Experience from './components/Experience';
import Products from './components/Products';
import TechStack from './components/TechStack';
import LiveDemoSection from './components/LiveDemoSection';
import Publications from './components/Publications';
import Clients from './components/Clients';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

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
      lenis.scrollTo(target, { offset: -navHeight });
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
        <About />
        <Experience />
        <Products />
        <TechStack />
        <LiveDemoSection />
        <Publications />
        <Clients />
        <Blog />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
