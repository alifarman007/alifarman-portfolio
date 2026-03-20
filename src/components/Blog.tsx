import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

export default function Blog() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const posts = [
    {
      category: 'COMPUTER VISION',
      title: 'From Jetson Nano to H100: How I Decide Where to Deploy',
      excerpt: 'A practical decision framework for edge vs cloud deployment based on latency, cost, and model size requirements.',
      readTime: '5 min',
      date: 'Mar 2026',
      link: '#',
      comingSoon: true
    },
    {
      category: 'NLP',
      title: 'Building RAG Over 13,000 Documents — The Hard Parts',
      excerpt: 'The practical challenges of enterprise RAG: chunking strategies, vector database scaling, and handling tabular data in PDFs.',
      readTime: '6 min',
      date: 'Apr 2026',
      link: '#',
      comingSoon: true
    }
  ];

  return (
    <section id="blog" className="py-24 md:py-32 relative z-10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-4"
        >
          07 — WRITINGS
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-16"
        >
          Thoughts on<br />Building AI
        </motion.h2>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="glass-card p-8 md:p-10 flex flex-col h-full group hover:-translate-y-2 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 relative overflow-hidden"
            >
              {post.comingSoon && (
                <div className="absolute top-6 right-6 bg-bg-elevated border border-border-subtle px-3 py-1 rounded-full font-mono text-[0.65rem] text-text-tertiary uppercase tracking-wider">
                  Coming Soon
                </div>
              )}
              <div className="font-mono text-[0.75rem] font-bold text-accent tracking-wider uppercase mb-6">
                {post.category}
              </div>

              <h3 className="font-display text-[1.5rem] md:text-[1.75rem] font-semibold text-text-primary leading-tight mb-4 group-hover:text-accent transition-colors">
                {post.title}
              </h3>

              <p className="font-sans text-[1rem] text-text-secondary mb-8 flex-grow">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between mt-auto pt-6 border-t border-border-subtle">
                <div className="font-mono text-[0.75rem] text-text-tertiary uppercase tracking-wider">
                  {post.readTime} <span className="mx-2">·</span> {post.date}
                </div>
                <div className="flex items-center text-text-tertiary font-sans text-[0.875rem] font-medium transition-all">
                  Read <ArrowRight size={16} className="ml-1 opacity-50" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
