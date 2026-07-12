import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Clients() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const clients = [
    { name: 'AGORA', context: 'Vision Counting · Chalan OCR' },
    { name: 'BRAC BANK', context: 'AI POS · Share of Voice Analytics' },
    { name: 'KAZI FOOD', context: 'AI Vision Counting Systems' },
    { name: 'KAZI FARMS', context: 'LLM Chatbot (RAG)' },
    { name: 'GOZAYAAN', context: 'Retail Visitor Analytics' },
    { name: 'ISTANBUL HOTEL', context: 'Asset Protection System' },
    { name: 'BABULAND', context: 'Ticket Syndicate Protection' },
  ];

  return (
    <section className="py-24 md:py-32 relative z-10 bg-bg-void/30 border-y border-border-subtle overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-16 text-center"
        >
          08 — CLIENTS
        </motion.div>

        <div ref={ref} className="flex flex-wrap justify-center items-center gap-x-12 md:gap-x-20 gap-y-12">
          {clients.map((client, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative cursor-default"
            >
              <h3 className="font-display text-2xl md:text-3xl font-bold text-text-tertiary group-hover:text-text-primary transition-colors duration-300">
                {client.name}
              </h3>
              
              {/* Tooltip */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                <div className="font-mono text-[0.6875rem] text-accent tracking-wider uppercase bg-bg-elevated px-3 py-1 rounded-full border border-accent/30 shadow-glow-sm">
                  {client.context}
                </div>
              </div>
              
              {/* Underline Glow */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300 shadow-glow-sm"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
