import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, MapPin, Github, Linkedin, Copy, Check } from 'lucide-react';
import AvailabilityChip from './AvailabilityChip';
import Magnetic from './Magnetic';
import { Eyebrow, MaskedHeading } from './Reveal';
import useSpotlight from './useSpotlight';

const EMAIL = 'alifarman.3027@gmail.com';

export default function Contact() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const spotlightRef = useSpotlight<HTMLDivElement>();
  const [copied, setCopied] = useState(false);

  const copyEmail = useCallback(async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(EMAIL);
      ok = true;
    } catch {
      // Fallback for browsers without the async clipboard API
      const ta = document.createElement('textarea');
      ta.value = EMAIL;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      } finally {
        document.body.removeChild(ta);
      }
    }
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }, []);

  return (
    <section className="py-24 md:py-32 relative z-10 bg-bg-void/50 horizon-t">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">

        <Eyebrow label="10 — CONTACT" className="mb-4" />

        <MaskedHeading
          lines={["Let's Build", 'Something']}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-10"
        />

        {/* Email centerpiece */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-16 lg:mb-24"
        >
          <AvailabilityChip className="mb-6" />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${EMAIL}`}
              className="link-underline font-mono font-medium text-[clamp(1.5rem,4.5vw,3.5rem)] leading-tight text-text-primary hover:text-accent transition-colors break-all"
            >
              {EMAIL}
            </a>
            <button
              onClick={copyEmail}
              aria-label="Copy email address to clipboard"
              className={`inline-flex items-center gap-2 h-10 px-4 rounded-full border font-mono text-[0.75rem] uppercase tracking-wider transition-all duration-300 hover:-translate-y-[1px] hover:shadow-glow-sm ${
                copied
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border-active text-text-secondary hover:border-accent/60 hover:text-accent'
              }`}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span aria-live="polite">{copied ? 'copied' : 'copy'}</span>
            </button>
          </div>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left Column */}
          <div className="lg:col-span-1">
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
                  <MapPin className="text-accent" size={20} />
                  <span>Dhaka, Bangladesh</span>
                </div>
                <div className="flex items-center gap-4 text-text-primary pt-2">
                  <a href="https://linkedin.com/in/alifarman07" target="_blank" rel="noopener noreferrer" className="link-underline flex items-center gap-2 hover:text-accent transition-colors">
                    <Linkedin size={20} /> LinkedIn
                  </a>
                  <span className="text-text-tertiary mx-2">·</span>
                  <a href="https://github.com/alifarman007" target="_blank" rel="noopener noreferrer" className="link-underline flex items-center gap-2 hover:text-accent transition-colors">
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

          {/* Right Column - Direct Contact */}
          <motion.div
            ref={spotlightRef}
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1 flex flex-col justify-center"
          >
            <div className="glass-card spotlight-card p-8 md:p-12 space-y-8">
              <h3 className="font-display text-2xl text-text-primary mb-2">Reach out directly</h3>
              <p className="font-sans text-text-secondary mb-8">
                I prefer direct emails over contact forms. Feel free to drop me a line about your project, and I'll get back to you within 24 hours.
              </p>

              <Magnetic className="w-full">
                <a
                  href={`mailto:${EMAIL}`}
                  className="w-full h-14 rounded-xl font-sans font-semibold text-[1rem] flex items-center justify-center gap-2 transition-all duration-300 bg-accent text-accent-ink hover:bg-accent-glow hover:-translate-y-[1px] hover:shadow-glow-md"
                >
                  <Mail size={20} />
                  Send an Email
                </a>
              </Magnetic>

              <div className="pt-6 border-t border-border-subtle flex flex-col gap-4">
                <a
                  href="https://linkedin.com/in/alifarman07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-14 rounded-xl font-sans font-medium text-[1rem] flex items-center justify-center gap-2 transition-all duration-300 bg-bg-elevated text-text-primary hover:bg-bg-elevated/80 hover:-translate-y-[1px] border border-border-subtle"
                >
                  <Linkedin size={20} />
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
