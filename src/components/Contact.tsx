import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, MapPin, Github, Linkedin, CheckCircle } from 'lucide-react';

export default function Contact() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative z-10 bg-bg-void/50 border-t border-border-subtle">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-4"
            >
              08 — CONTACT
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-8"
            >
              Let's Build<br />Something
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-sans text-[1.125rem] text-text-secondary leading-[1.8] space-y-8"
            >
              <p className="text-[1.5rem] font-display text-text-primary leading-tight">
                Got a vision that needs AI?<br />Let's make it real.
              </p>
              
              <p>
                I'm open to AI consulting, product development, team collaboration, and full-time opportunities.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-4 text-text-primary">
                  <Mail className="text-accent" size={20} />
                  <a href="mailto:alifarman.3023@gmail.com" className="hover:text-accent transition-colors">alifarman.3023@gmail.com</a>
                </div>
                <div className="flex items-center gap-4 text-text-primary">
                  <MapPin className="text-accent" size={20} />
                  <span>Dhaka, Bangladesh</span>
                </div>
                <div className="flex items-center gap-4 text-text-primary pt-2">
                  <a href="https://linkedin.com/in/alifarman07" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                    <Linkedin size={20} /> LinkedIn
                  </a>
                  <span className="text-text-tertiary mx-2">·</span>
                  <a href="https://github.com/alifarman007" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                    <Github size={20} /> GitHub
                  </a>
                </div>
              </div>

              <div className="glass-card p-4 inline-flex items-center gap-3 mt-8 border-accent/20">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-live opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-status-live"></span>
                </div>
                <span className="font-mono text-[0.8125rem] text-text-primary tracking-wider uppercase">
                  Available for new projects
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 space-y-8">
              
              <div className="relative group">
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-transparent border-b border-border-subtle py-3 text-text-primary font-sans focus:outline-none focus:border-accent transition-colors peer placeholder-transparent"
                  placeholder="Your Name"
                />
                <label
                  htmlFor="name"
                  className="absolute left-0 top-3 text-text-tertiary font-sans text-[1rem] transition-all peer-focus:-top-3.5 peer-focus:text-[0.75rem] peer-focus:text-accent peer-valid:-top-3.5 peer-valid:text-[0.75rem] peer-valid:text-text-secondary cursor-text"
                >
                  Your Name
                </label>
              </div>

              <div className="relative group">
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-transparent border-b border-border-subtle py-3 text-text-primary font-sans focus:outline-none focus:border-accent transition-colors peer placeholder-transparent"
                  placeholder="Email"
                />
                <label
                  htmlFor="email"
                  className="absolute left-0 top-3 text-text-tertiary font-sans text-[1rem] transition-all peer-focus:-top-3.5 peer-focus:text-[0.75rem] peer-focus:text-accent peer-valid:-top-3.5 peer-valid:text-[0.75rem] peer-valid:text-text-secondary cursor-text"
                >
                  Email
                </label>
              </div>

              <div className="relative group">
                <select
                  id="interest"
                  required
                  className="w-full bg-transparent border-b border-border-subtle py-3 text-text-primary font-sans focus:outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled className="bg-bg-elevated text-text-tertiary">I'm looking for...</option>
                  <option value="consulting" className="bg-bg-elevated">AI/ML Consulting</option>
                  <option value="development" className="bg-bg-elevated">Custom AI Product Development</option>
                  <option value="fulltime" className="bg-bg-elevated">Full-Time Opportunity</option>
                  <option value="research" className="bg-bg-elevated">Research Collaboration</option>
                  <option value="speaking" className="bg-bg-elevated">Speaking / Workshop</option>
                  <option value="other" className="bg-bg-elevated">Other</option>
                </select>
                <div className="absolute right-0 top-4 pointer-events-none text-text-tertiary">
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              <div className="relative group pt-2">
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-border-subtle py-3 text-text-primary font-sans focus:outline-none focus:border-accent transition-colors peer placeholder-transparent resize-none"
                  placeholder="Tell me about your project"
                ></textarea>
                <label
                  htmlFor="message"
                  className="absolute left-0 top-5 text-text-tertiary font-sans text-[1rem] transition-all peer-focus:-top-2 peer-focus:text-[0.75rem] peer-focus:text-accent peer-valid:-top-2 peer-valid:text-[0.75rem] peer-valid:text-text-secondary cursor-text"
                >
                  Tell me about your project
                </label>
              </div>

              <button
                type="submit"
                disabled={formState !== 'idle'}
                className={`w-full h-14 rounded-xl font-sans font-medium text-[1rem] flex items-center justify-center gap-2 transition-all duration-300 ${
                  formState === 'success'
                    ? 'bg-status-live text-white'
                    : 'bg-accent text-white hover:bg-accent-glow hover:shadow-glow-md'
                }`}
              >
                {formState === 'idle' && (
                  <>
                    <span className="w-2 h-2 rounded-full bg-white"></span>
                    Send Message
                  </>
                )}
                {formState === 'submitting' && (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                )}
                {formState === 'success' && (
                  <>
                    <CheckCircle size={20} />
                    Message sent! I'll reply within 24 hours.
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
