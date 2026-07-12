/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import CursorGlow from './components/CursorGlow';
import Hero from './components/Hero';
import MetricsBar from './components/MetricsBar';
import FlagshipWork from './components/FlagshipWork';
import About from './components/About';
import Experience from './components/Experience';
import Products from './components/Products';
import TechStack from './components/TechStack';
import Publications from './components/Publications';
import Clients from './components/Clients';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary font-sans selection:bg-accent/30 selection:text-accent-glow relative">
      <div className="grain pointer-events-none z-[100]"></div>
      <div className="fixed inset-0 dot-grid pointer-events-none z-0"></div>
      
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
        <Publications />
        <Clients />
        <Blog />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
