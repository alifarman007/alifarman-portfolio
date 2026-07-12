import { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import { stats } from '../data/stats';
import AvailabilityChip from './AvailabilityChip';
import Magnetic from './Magnetic';

// The workbench visual fades in at ~0.7s anyway — loading it as its own
// chunk keeps its render work off the critical path.
const AIEngineerWorkbench = lazy(() => import('./hero/AIEngineerWorkbench'));

export default function Hero() {
  const nameFirst = "ALIF".split("");
  const nameLast = "ARMAN".split("");
  const [shimmer, setShimmer] = useState(false);

  useEffect(() => {
    // The boot overlay lives in index.html and may finish before React mounts.
    if ((window as Window & { __bootDone?: boolean }).__bootDone) {
      setShimmer(true);
      return;
    }
    const onBootDone = () => setShimmer(true);
    window.addEventListener('boot:done', onBootDone);
    return () => window.removeEventListener('boot:done', onBootDone);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">

      <div className="max-w-[1400px] mx-auto px-5 md:px-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mb-5"
          >
            <AvailabilityChip />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-6"
          >
            AI Engineer & Product Builder
          </motion.div>

          <h1 className="font-display font-bold text-text-primary leading-[1.05] tracking-tight mb-8 text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            <div className="flex flex-wrap gap-x-4 md:gap-x-8 overflow-hidden">
              <div className="flex">
                {nameFirst.map((letter, i) => (
                  <motion.span
                    key={`first-${i}`}
                    className="inline-block"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.03 }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
              <div className={`flex ${shimmer ? 'arman-shimmer' : ''}`}>
                {nameLast.map((letter, i) => (
                  <motion.span
                    key={`last-${i}`}
                    className="inline-block text-accent drop-shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.34 + i * 0.03 }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            </div>
          </h1>

          {/* Transform-only entrance: this paragraph is the LCP element — an
              opacity fade would delay LCP by the animation length. */}
          <motion.p
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="font-sans text-[1.125rem] text-text-secondary leading-[1.7] max-w-xl mb-10"
          >
            I architect and deploy production AI systems that see, read, reason,
            and act — from RAG agents over 13,000+ documents to vision at the edge.
            {' '}{stats.systemsBuilt}+ shipped systems. {stats.yearsBuilding}+ years.
            Leading a team of {stats.teamSize}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6, type: 'spring' }}
            className="flex flex-wrap gap-4"
          >
            <Magnetic>
              <a
                href="#products"
                className="h-12 px-8 rounded-full bg-accent text-accent-ink font-sans font-semibold flex items-center gap-2 hover:-translate-y-[1px] hover:shadow-glow-md transition-all duration-300"
              >
                <span className="w-2 h-2 rounded-full bg-accent-ink"></span>
                Explore My Work
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="/resume/Alif-Arman-AI-Engineer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-8 rounded-full bg-transparent border border-accent text-accent font-sans font-medium flex items-center gap-2 hover:bg-accent/10 hover:-translate-y-[1px] hover:shadow-glow-sm transition-all duration-300"
              >
                <Download size={18} />
                Download Resume
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Column - Hero Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="lg:col-span-5 relative h-[400px] lg:h-[600px] w-full flex items-center justify-center"
        >
          <Suspense fallback={null}>
            <AIEngineerWorkbench />
          </Suspense>
        </motion.div>
      </div>

      {/* Tech Marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="absolute bottom-20 left-0 right-0 overflow-hidden flex flex-col gap-2 opacity-40 pointer-events-none"
      >
        <div className="flex whitespace-nowrap animate-marquee w-max">
          <span className="font-mono text-[0.75rem] text-text-tertiary mx-4">YOLO v8/v11/v26 • DETECTRON2 • PyTorch • TensorFlow • OpenCV • TensorRT • ONNX • FAISS • YOLO v8/v11/v26 • DETECTRON2 • PyTorch • TensorFlow • OpenCV • TensorRT • ONNX • FAISS •</span>
          <span className="font-mono text-[0.75rem] text-text-tertiary mx-4">YOLO v8/v11/v26 • DETECTRON2 • PyTorch • TensorFlow • OpenCV • TensorRT • ONNX • FAISS • YOLO v8/v11/v26 • DETECTRON2 • PyTorch • TensorFlow • OpenCV • TensorRT • ONNX • FAISS •</span>
        </div>
        <div className="flex whitespace-nowrap animate-marquee-reverse w-max">
          <span className="font-mono text-[0.75rem] text-text-tertiary mx-4">DOCKER • KUBERNETES • AWS • NVIDIA A100 • JETSON NANO • LANGCHAIN • RAG • AGENTS • MCP • FastAPI • DOCKER • KUBERNETES • AWS • NVIDIA A100 • JETSON NANO • LANGCHAIN • RAG • AGENTS • MCP • FastAPI •</span>
          <span className="font-mono text-[0.75rem] text-text-tertiary mx-4">DOCKER • KUBERNETES • AWS • NVIDIA A100 • JETSON NANO • LANGCHAIN • RAG • AGENTS • MCP • FastAPI • DOCKER • KUBERNETES • AWS • NVIDIA A100 • JETSON NANO • LANGCHAIN • RAG • AGENTS • MCP • FastAPI •</span>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-tertiary"
      >
        <ArrowDown size={20} />
      </motion.div>
    </section>
  );
}
