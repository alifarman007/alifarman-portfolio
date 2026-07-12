import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function TechStack() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const categories = [
    {
      name: 'AI / ML FRAMEWORKS',
      skills: ['PyTorch', 'TF/Keras', 'ONNX', 'TensorRT', 'Scikit-learn', 'HuggingFace Trans.', 'Weights&Biases']
    },
    {
      name: 'COMPUTER VISION',
      skills: ['YOLO v8/v11/v26', 'Detectron2', 'OpenCV', 'Custom CNN', 'Real-time Detection & Tracking']
    },
    {
      name: 'NLP & LLMs',
      skills: ['RAG', 'LangChain', 'FAISS', 'ChromaDB', 'Fine-tuning', 'Prompt Engineering']
    },
    {
      name: 'DOCUMENT AI',
      skills: ['OCR Engines', 'Bangla OCR', 'Table Analysis', 'ERP Integ.']
    },
    {
      name: 'MLOPS & DEPLOYMENT',
      skills: ['Docker', 'Kubernetes', 'FastAPI', 'Flask', 'REST API', 'CI/CD', 'Model Optimization']
    },
    {
      name: 'CLOUD & INFRASTRUCTURE',
      skills: ['AWS (EC2,S3,SageMaker,Λ)', 'GCP', 'On-Prem GPU Servers', 'NVIDIA A100', 'NVIDIA H100', 'RTX 5090/5070']
    },
    {
      name: 'EDGE COMPUTING',
      skills: ['NVIDIA Jetson', 'Raspberry Pi', 'Arduino', 'ESP32']
    },
    {
      name: 'LANGUAGES & DATABASES',
      skills: ['Python', 'C++', 'Bash', 'PostgreSQL', 'MySQL', 'FAISS Vector']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <section id="skills" className="py-24 md:py-32 relative z-10 bg-bg-void/50 border-y border-border-subtle">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-4 text-center"
        >
          05 — SKILLS
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-16 text-center"
        >
          Technologies &<br />Infrastructure
        </motion.h2>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          {categories.map((category) => (
            <motion.div
              key={category.name}
              variants={itemVariants}
              className="flex flex-col rounded-xl p-4 -m-4 border border-transparent hover:border-border-subtle hover:bg-bg-primary/25 transition-colors duration-300"
            >
              <h3 className="font-mono text-[0.75rem] text-text-tertiary uppercase tracking-widest mb-4 border-b border-border-subtle pb-2 flex items-center justify-between gap-4">
                <span>{category.name}</span>
                <span className="text-[0.65rem] text-accent/80">{category.skills.length}</span>
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, j) => (
                  <span
                    key={j}
                    className="px-3 py-1.5 rounded-md bg-bg-surface border border-border-subtle font-mono text-[0.8125rem] text-text-secondary hover:border-accent/50 hover:bg-bg-elevated hover:text-text-primary hover:shadow-glow-sm transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
