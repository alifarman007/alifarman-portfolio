import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, GraduationCap, FileText, Trophy } from 'lucide-react';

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
              01 — ABOUT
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
              className="relative w-full max-w-[320px] mx-auto lg:ml-auto aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-bg-surface to-bg-elevated border-2 border-accent/20 flex items-center justify-center group"
            >
              {/* Fallback Silhouette / Avatar */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,214,160,0.1)_0%,transparent_70%)] opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
              <svg className="w-32 h-32 text-accent/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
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
