import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink } from 'lucide-react';

export default function Publications() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const pubs = [
    {
      publisher: 'IEEE',
      year: '2025',
      title: 'Hybrid Deep Learning and Machine Learning Approach for Early Guava Disease Detection and Classification',
      venue: 'IEEE Photonics Society Bangladesh Chapter',
      tags: ['Computer Vision', 'Deep Learning', 'Agriculture'],
      link: '#'
    },
    {
      publisher: 'SPRINGER',
      year: '2023',
      title: 'Design and Development of a NLP-Based Assistive Platform to Facilitate Smooth Transition from Bengali Regional to Colloquial Language',
      venue: 'TEHI 2023',
      tags: ['NLP', 'Bengali Language', 'Translation'],
      link: '#'
    }
  ];

  return (
    <section id="publications" className="py-24 md:py-32 relative z-10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-4"
        >
          06 — PUBLICATIONS
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-16"
        >
          Research &<br />Academic Work
        </motion.h2>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {pubs.map((pub, i) => {
            const CardWrapper = pub.link !== '#' ? motion.a : motion.div;
            const wrapperProps = pub.link !== '#' ? { href: pub.link, target: "_blank", rel: "noopener noreferrer" } : {};
            
            return (
              <CardWrapper
                {...wrapperProps}
                key={i}
                initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                className={`glass-card p-8 md:p-10 flex flex-col h-full group transition-all duration-300 ${pub.link !== '#' ? 'hover:-translate-y-2 hover:border-accent/40 hover:shadow-card-hover cursor-pointer' : ''}`}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="font-mono text-[0.875rem] font-bold text-accent tracking-wider uppercase">
                    {pub.publisher} <span className="text-text-tertiary mx-2">·</span> {pub.year}
                  </div>
                  {pub.link !== '#' && <ExternalLink size={20} className="text-text-tertiary group-hover:text-accent transition-colors" />}
                </div>

                <h3 className={`font-display text-[1.5rem] md:text-[1.75rem] font-semibold text-text-primary leading-tight mb-4 transition-colors ${pub.link !== '#' ? 'group-hover:text-accent' : ''}`}>
                  {pub.title}
                </h3>

                <p className="font-sans text-[1rem] text-text-secondary mb-8 flex-grow">
                  {pub.venue}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {pub.tags.map((tag, j) => (
                    <span key={j} className={`px-3 py-1.5 rounded bg-bg-surface border border-border-subtle font-mono text-[0.75rem] text-text-tertiary transition-colors ${pub.link !== '#' ? 'group-hover:border-accent/30' : ''}`}>
                      [{tag}]
                    </span>
                  ))}
                </div>
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
