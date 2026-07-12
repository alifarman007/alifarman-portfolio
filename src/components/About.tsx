import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  BrainCircuit,
  CircuitBoard,
  Code2,
  Database,
  Eye,
  FileText,
  GraduationCap,
  MapPin,
  ServerCog,
  Trophy,
} from 'lucide-react';

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const details = [
    { icon: <MapPin size={18} />, text1: 'Dhaka, Bangladesh' },
    { icon: <GraduationCap size={18} />, text1: 'BSc EEE, AUST', text2: 'Class of 2020' },
    { icon: <FileText size={18} />, text1: 'IEEE + Springer', text2: 'Published' },
    { icon: <Trophy size={18} />, text1: '3x Champion', text2: 'Robotics Comp.' },
  ];

  const workbenchNodes = [
    { x: 18, y: 36, delay: 0, label: 'Data', icon: Database, tone: 'text-blue' },
    { x: 82, y: 36, delay: 0.2, label: 'Model', icon: BrainCircuit, tone: 'text-accent' },
    { x: 18, y: 66, delay: 0.35, label: 'Vision', icon: Eye, tone: 'text-amber' },
    { x: 82, y: 66, delay: 0.5, label: 'API', icon: ServerCog, tone: 'text-rose' },
  ];

  const signalPaths = [
    [18, 36, 50, 51],
    [82, 36, 50, 51],
    [18, 66, 50, 51],
    [82, 66, 50, 51],
    [18, 36, 18, 66],
    [82, 36, 82, 66],
  ];

  const pipeline = [
    { icon: <Database size={14} />, label: 'Ingest' },
    { icon: <BrainCircuit size={14} />, label: 'Train' },
    { icon: <ServerCog size={14} />, label: 'Deploy' },
  ];

  const codeLines = [
    'features = encode(data)',
    'model = tune(weights)',
    'serve(inference_api)',
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative z-10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-4"
            >
              02 — ABOUT
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-8"
            >
              From Circuits to<br />Neural Networks
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-sans text-[1.125rem] text-text-secondary leading-[1.8] space-y-6"
            >
              <p>
                I started my career soldering circuits and programming microcontrollers —
                building IoT products you could hold in your hand. That foundation in
                hardware taught me something most AI engineers never learn: the entire
                system matters, not just the model.
              </p>
              <p>
                Today, I lead a team of 7 engineers at Sysnova building AI systems that
                process 26 camera feeds simultaneously, read Bangla handwriting better
                than Google's OCR, and power enterprise chatbots across 13,000+ document
                knowledge bases. I make all architecture decisions — from model selection
                to whether we deploy on a Jetson Nano or an H100.
              </p>
              <p>
                My work spans computer vision, NLP, document AI, conversational AI, and
                embedded ML. But the common thread is always the same: I don't build
                models. I build products.
              </p>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative w-full max-w-[380px] mx-auto lg:ml-auto aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-bg-surface via-bg-elevated to-bg-void border border-accent/25 shadow-glow-sm group"
            >
              <div className="absolute inset-0 opacity-70 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,214,160,0.16)_0%,transparent_58%)] opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
              
              <motion.div
                className="absolute left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent to-transparent shadow-glow-sm"
                animate={{ y: [36, 388, 36], opacity: [0.1, 0.75, 0.1] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              />

              <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[0.6875rem] text-accent tracking-[0.18em] uppercase">
                  <Code2 size={14} />
                  AI Workbench
                </div>
                <div className="flex items-center gap-2 font-mono text-[0.6875rem] text-text-tertiary">
                  <span className="h-1.5 w-1.5 rounded-full bg-status-live shadow-glow-sm" />
                  building
                </div>
              </div>

              <div className="absolute inset-x-5 top-14 grid grid-cols-3 gap-2">
                {pipeline.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.35, delay: 0.45 + i * 0.08 }}
                    className="rounded-lg border border-border-subtle bg-bg-primary/55 px-2.5 py-2 backdrop-blur-sm"
                  >
                    <div className="mb-1 text-accent">{item.icon}</div>
                    <div className="font-mono text-[0.62rem] text-text-tertiary uppercase tracking-[0.12em]">{item.label}</div>
                  </motion.div>
                ))}
              </div>

              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {signalPaths.map(([x1, y1, x2, y2], i) => (
                  <motion.line
                    key={`${x1}-${y1}-${x2}-${y2}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={i % 3 === 0 ? '#3B82F6' : '#06D6A0'}
                    strokeWidth="0.35"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={inView ? { pathLength: [0.08, 1, 0.08], opacity: [0.1, 0.7, 0.1] } : {}}
                    transition={{ duration: 3.4, delay: 0.35 + i * 0.08, repeat: Infinity, ease: 'easeInOut' }}
                  />
                ))}
              </svg>

              <motion.div
                className="absolute left-1/2 top-[52%] h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-accent/35 bg-bg-primary/85 backdrop-blur-md flex flex-col items-center justify-center shadow-glow-md"
                animate={{ boxShadow: ['0 0 24px rgba(6,214,160,0.14)', '0 0 46px rgba(6,214,160,0.3)', '0 0 24px rgba(6,214,160,0.14)'] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <motion.div
                  className="absolute inset-3 rounded-xl border border-dashed border-accent/20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                />
                <CircuitBoard size={42} className="relative z-10 text-accent mb-3" strokeWidth={1.5} />
                <div className="relative z-10 font-mono text-[0.7rem] text-text-primary tracking-[0.2em] uppercase">Engineer</div>
                <div className="relative z-10 mt-2 h-1 w-16 overflow-hidden rounded-full bg-bg-surface">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-accent via-blue to-amber"
                    animate={{ x: ['-75%', '85%', '-75%'] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              </motion.div>

              {workbenchNodes.map((node, i) => {
                const Icon = node.icon;

                return (
                <div
                  key={node.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                >
                  <motion.div
                    className="h-14 w-16 rounded-xl border border-accent/30 bg-bg-primary/75 backdrop-blur-sm flex flex-col items-center justify-center gap-1"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: [1, 1.08, 1], y: [0, i % 2 === 0 ? -5 : 5, 0] } : {}}
                    transition={{ duration: 3.2, delay: 0.5 + node.delay, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Icon size={16} className={node.tone} />
                    <span className="font-mono text-[0.55rem] text-text-tertiary uppercase tracking-[0.1em]">{node.label}</span>
                  </motion.div>
                </div>
                );
              })}

              <motion.div
                className="absolute left-1/2 top-[31%] -translate-x-1/2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[0.62rem] text-accent uppercase tracking-[0.16em]"
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                model loop
              </motion.div>

              <div className="absolute inset-x-5 bottom-5 rounded-xl border border-border-subtle bg-bg-primary/80 backdrop-blur-md overflow-hidden">
                <div className="flex items-center justify-between border-b border-border-subtle px-3 py-2">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose/80" />
                    <span className="h-2 w-2 rounded-full bg-amber/80" />
                    <span className="h-2 w-2 rounded-full bg-accent/80" />
                  </div>
                  <span className="font-mono text-[0.65rem] text-text-tertiary">ai_engineer.py</span>
                </div>
                <div className="space-y-2 px-3 py-3">
                  {codeLines.map((line, i) => (
                    <div key={line} className="flex items-center gap-2">
                      <span className="font-mono text-[0.65rem] text-text-tertiary">0{i + 1}</span>
                      <span className="font-mono text-[0.65rem] text-text-secondary whitespace-nowrap">{line}</span>
                      <motion.div
                        className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-accent/70 to-blue/70"
                        animate={{ opacity: [0.35, 1, 0.35] }}
                        transition={{ duration: 2.4, delay: i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Floating Detail Cards */}
            <div className="relative mt-8 md:absolute md:-left-12 md:top-1/2 md:-translate-y-1/2 flex flex-col gap-4 z-10">
              {details.map((detail, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.05 }}
                  className="glass-card px-4 py-3 flex items-center gap-3 hover:-translate-y-1 hover:border-accent/40 transition-all duration-300 shadow-lg w-max mx-auto md:mx-0"
                >
                  <div className="text-accent">{detail.icon}</div>
                  <div className="font-sans text-[0.875rem] text-text-primary leading-tight">
                    <span className="block">{detail.text1}</span>
                    {detail.text2 && <span className="block text-text-tertiary text-[0.75rem] mt-0.5">{detail.text2}</span>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
