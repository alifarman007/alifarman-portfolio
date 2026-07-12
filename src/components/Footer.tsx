import { motion, useReducedMotion } from 'framer-motion';

export default function Footer() {
  const reduceMotion = useReducedMotion();

  return (
    <footer className="py-12 horizon-t bg-bg-void relative z-10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">

        {/* Big-type contact line */}
        <a href="#contact" className="block pt-8 pb-16 md:pb-20 overflow-hidden" aria-label="Let's build something intelligent — go to contact">
          <motion.span
            className="outline-display block font-display font-bold uppercase leading-[0.95] tracking-tight text-[clamp(3rem,9vw,8rem)]"
            initial={reduceMotion ? false : { y: '110%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
          >
            Let's Build Something Intelligent
          </motion.span>
        </a>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          <div className="md:col-span-6 lg:col-span-4">
            <a href="#home" className="font-display font-semibold text-2xl tracking-wide text-text-primary block mb-2">
              ALIF ARMAN
            </a>
            <div className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-6">
              AI Engineer & Product Builder
            </div>
            <p className="font-sans text-[0.875rem] text-text-secondary max-w-xs leading-relaxed">
              Architecting and deploying production AI systems that see, read, understand, and decide.
            </p>
          </div>

          <div className="md:col-span-3 lg:col-span-2 lg:col-start-7">
            <h3 className="font-mono text-[0.75rem] text-text-caption uppercase tracking-widest mb-6">Navigate</h3>
            <ul className="space-y-4">
              {['About', 'Skills', 'Products', 'Experience', 'Publications', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="link-underline font-sans text-[0.875rem] text-text-secondary hover:text-accent transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-span-2">
            <h3 className="font-mono text-[0.75rem] text-text-caption uppercase tracking-widest mb-6">Connect</h3>
            <ul className="space-y-4">
              <li>
                <a href="https://linkedin.com/in/alifarman07" target="_blank" rel="noopener noreferrer" className="link-underline font-sans text-[0.875rem] text-text-secondary hover:text-accent transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com/alifarman007" target="_blank" rel="noopener noreferrer" className="link-underline font-sans text-[0.875rem] text-text-secondary hover:text-accent transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href="mailto:alifarman.3027@gmail.com" className="link-underline font-sans text-[0.875rem] text-text-secondary hover:text-accent transition-colors">
                  Email
                </a>
              </li>
              <li>
                <a href="/resume/Alif-Arman-AI-Engineer.pdf" target="_blank" rel="noopener noreferrer" className="link-underline font-sans text-[0.875rem] text-text-secondary hover:text-accent transition-colors">
                  Resume
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[0.8125rem] text-text-caption">
            © {new Date().getFullYear()} Alif Arman. All rights reserved.
          </p>
          <p className="font-sans text-[0.8125rem] text-text-caption">
            Built with React & Tailwind.
          </p>
        </div>

      </div>
    </footer>
  );
}
