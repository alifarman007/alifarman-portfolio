import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

export default function Blog() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const notes = [
    {
      category: 'EDGE AI',
      title: "Edge vs cloud isn't a religion",
      body: 'I deploy to Jetson when latency must stay under 100ms and connectivity is unreliable; H100s when batch throughput wins. The decision is a table, not a preference.',
    },
    {
      category: 'RAG',
      title: 'RAG over 13,000 documents fails on chunking, not embeddings',
      body: 'Tables inside PDFs and inconsistent headers break retrieval long before the vector DB does. Fix document structure first — the embeddings were never the problem.',
    },
    {
      category: 'COMPUTER VISION',
      title: '26 camera feeds at 30FPS is a scheduling problem',
      body: 'TensorRT got us 3× throughput, but frame-batching strategy is what kept GPU utilization above 85%. The model is rarely the bottleneck; the pipeline is.',
    },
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
          09 — FIELD NOTES
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-16"
        >
          Lessons from<br />Production
        </motion.h2>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {notes.map((note, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="glass-card p-8 md:p-10 flex flex-col h-full hover:border-accent/40 transition-colors duration-300"
            >
              <div className="font-mono text-[0.75rem] font-bold text-accent tracking-wider uppercase mb-6">
                {note.category}
              </div>

              <h3 className="font-display text-[1.375rem] md:text-[1.5rem] font-semibold text-text-primary leading-tight mb-4">
                {note.title}
              </h3>

              <p className="font-sans text-[1rem] text-text-secondary leading-relaxed">
                {note.body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12"
        >
          <a
            href="https://linkedin.com/in/alifarman07"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-sans text-[0.9375rem] font-medium text-accent hover:text-accent-glow transition-colors"
          >
            Full write-ups on LinkedIn <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
