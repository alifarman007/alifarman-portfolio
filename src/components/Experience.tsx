import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Experience() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      date: 'Feb 2025 – Present',
      company: 'SYSNOVA INFORMATION SYSTEMS LIMITED',
      role: 'AI Engineer',
      description: 'Lead AI engineer. Architecting, developing, and deploying the company\'s full AI product portfolio. Leading a team of 7 engineers. Making all architecture decisions — model selection, training strategy, deployment approach.',
      achievements: [
        '26 camera feeds at 30 FPS, 98% accuracy',
        'Bangla OCR at 92% (beats Google & AWS)',
        'RAG chatbot over 13,000+ doc knowledge base',
        'CV security systems for 3 clients',
        'Chinese↔Bangla neural machine translation'
      ],
      tech: ['YOLO', 'RAG', 'PyTorch', 'Docker']
    },
    {
      date: 'Apr 2022 – Feb 2025',
      company: 'DEKKO ISHO GROUP',
      role: 'Embedded & Machine Learning Engineer',
      description: 'Led multidisciplinary teams designing ML-integrated embedded systems and IoT products for manufacturing.',
      achievements: [
        'YOLO models on edge for factory monitoring',
        'ML inference on Jetson Nano, RPi, ESP32',
        'Hardware-software integration for production lines',
        'Led cross-functional HW + SW engineering teams'
      ],
      tech: ['Jetson', 'YOLO', 'Arduino', 'OpenCV']
    },
    {
      date: 'Apr 2021 – Apr 2022',
      company: 'DEKKO ISHO GROUP',
      role: 'Research & Development Engineer',
      description: 'R&D of ML + embedded + IoT solutions. PCB design and embedded firmware.',
      achievements: [],
      tech: []
    },
    {
      date: 'Sep 2020 – Mar 2021',
      company: 'DEKKO ISHO GROUP',
      role: 'Junior R&D Engineer',
      description: 'Embedded systems and IoT prototyping. Hardware-software integration.',
      achievements: [],
      tech: []
    },
    {
      date: '2016 – 2020',
      company: 'AHSANULLAH UNIVERSITY OF SCIENCE & TECHNOLOGY',
      role: 'BSc, Electrical & Electronic Engineering',
      description: '',
      achievements: [
        '🏆 Champion — LFR, Technomania 18',
        '🏆 Champion — Project Showcase, Code War 18',
        '🏆 Champion — Roborace, Techfiesta 18',
        '📋 VP, AUST EEE Society',
        '📋 General Secretary, AUST Innovation & Design Club'
      ],
      tech: []
    }
  ];

  return (
    <section id="experience" className="py-24 md:py-32 relative z-10 bg-bg-void/30">
      <div className="max-w-[1000px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-4 text-center md:text-left"
        >
          02 — EXPERIENCE
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-16 text-center md:text-left"
        >
          Where I've Built
        </motion.h2>

        <div ref={ref} className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent to-amber -translate-x-1/2 opacity-20" />
          
          {/* Animated Line Draw */}
          <motion.div
            initial={{ height: 0 }}
            animate={inView ? { height: '100%' } : {}}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-accent to-amber -translate-x-1/2"
          />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div key={i} className={`relative flex flex-col md:flex-row items-start ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 w-3 h-3 rounded-full bg-bg-primary border-2 border-accent z-10 shadow-glow-sm">
                  {i === 0 && (
                    <div className="absolute inset-0 rounded-full bg-accent animate-ping opacity-75" />
                  )}
                  {i === 0 && (
                    <div className="absolute inset-0 rounded-full bg-accent" />
                  )}
                </div>

                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}
                >
                  <div className="glass-card p-6 md:p-8 hover:border-accent/30 transition-colors duration-300">
                    <div className="font-mono text-[0.75rem] text-text-tertiary mb-2">{exp.date}</div>
                    <h3 className="font-display text-[1.25rem] font-semibold text-text-primary mb-1">{exp.company}</h3>
                    <div className="font-sans text-[1rem] text-accent font-medium mb-4">{exp.role}</div>
                    
                    {exp.description && (
                      <p className="font-sans text-[0.9375rem] text-text-secondary leading-relaxed mb-4">
                        {exp.description}
                      </p>
                    )}

                    {exp.achievements.length > 0 && (
                      <div className="mb-4">
                        {exp.company !== 'AHSANULLAH UNIVERSITY OF SCIENCE & TECHNOLOGY' && (
                          <div className="font-mono text-[0.75rem] text-text-tertiary mb-2 uppercase tracking-wider">Key Achievements:</div>
                        )}
                        <ul className="space-y-1.5">
                          {exp.achievements.map((ach, j) => (
                            <li key={j} className="font-sans text-[0.9375rem] text-text-secondary flex items-start gap-2">
                              {exp.company !== 'AHSANULLAH UNIVERSITY OF SCIENCE & TECHNOLOGY' && (
                                <span className="text-accent mt-1">→</span>
                              )}
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {exp.tech.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-6">
                        {exp.tech.map((t, j) => (
                          <span key={j} className="px-2 py-1 rounded bg-bg-surface border border-border-subtle font-mono text-[0.75rem] text-text-secondary">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
