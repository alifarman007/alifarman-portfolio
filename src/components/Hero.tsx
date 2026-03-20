import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';

export default function Hero() {
  const nameFirst = "ALIF".split("");
  const nameLast = "ARMAN".split("");

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      {/* Ambient Glow */}
      <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(6,214,160,0.12)_0%,transparent_70%)] blur-[60px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(6,214,160,0.08)_0%,transparent_70%)] blur-[80px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 md:px-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-6"
          >
            AI Engineer & Product Builder
          </motion.div>

          <h1 className="font-display font-bold text-text-primary leading-[1.05] tracking-tight mb-8 text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            <div className="flex flex-wrap gap-x-4 md:gap-x-8 overflow-hidden">
              <div className="flex">
                {nameFirst.map((letter, i) => (
                  <motion.span
                    key={`first-${i}`}
                    className="inline-block"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.45 + i * 0.035 }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
              <div className="flex">
                {nameLast.map((letter, i) => (
                  <motion.span
                    key={`last-${i}`}
                    className="inline-block text-accent drop-shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 + i * 0.035 }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            </div>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="font-sans text-[1.125rem] text-text-secondary leading-[1.7] max-w-xl mb-10"
          >
            I architect and deploy production AI systems that see, read,
            understand, and decide — from edge devices to GPU clusters.
            15+ shipped products. 5+ years. Leading a team of 7.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.05, type: 'spring' }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#products"
              className="h-12 px-8 rounded-full bg-accent text-white font-sans font-medium flex items-center gap-2 hover:scale-[1.02] hover:shadow-glow-md transition-all duration-300"
            >
              <span className="w-2 h-2 rounded-full bg-white"></span>
              Explore My Work
            </a>
            <a
              href="https://drive.google.com/file/d/1tLeDAS_HLGELTs-iLhNNJoqCUOgq93lO/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 px-8 rounded-full bg-transparent border border-accent text-accent font-sans font-medium flex items-center gap-2 hover:scale-[1.02] hover:bg-accent/10 transition-all duration-300"
            >
              <Download size={18} />
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right Column - Neural Viz */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="lg:col-span-5 relative h-[400px] lg:h-[600px] w-full flex items-center justify-center"
        >
          {/* Animated Neural Viz */}
          <div className="relative w-full max-w-[400px] aspect-square">
            {Array.from({ length: 25 }).map((_, i) => {
              const startX = Math.random() * 100;
              const startY = Math.random() * 100;
              return (
                <motion.div
                  key={i}
                  className="absolute w-1.5 h-1.5 bg-accent rounded-full"
                  style={{
                    top: `${startY}%`,
                    left: `${startX}%`,
                    boxShadow: '0 0 10px rgba(6, 214, 160, 0.5)',
                  }}
                  animate={{
                    y: [0, Math.random() * 30 - 15, 0],
                    x: [0, Math.random() * 30 - 15, 0],
                    opacity: [0.3, 1, 0.3]
                  }}
                  transition={{
                    duration: 3 + Math.random() * 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              );
            })}
            <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="none">
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.line
                  key={i}
                  x1={`${Math.random() * 100}`}
                  y1={`${Math.random() * 100}`}
                  x2={`${Math.random() * 100}`}
                  y2={`${Math.random() * 100}`}
                  stroke="#06D6A0"
                  strokeWidth="0.2"
                  animate={{
                    opacity: [0.1, 0.6, 0.1],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Tech Marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-20 left-0 right-0 overflow-hidden flex flex-col gap-2 opacity-40 pointer-events-none"
      >
        <div className="flex whitespace-nowrap animate-marquee w-max">
          <span className="font-mono text-[0.75rem] text-text-tertiary mx-4">YOLO v8/v11/v26 • DETECTRON2 • PyTorch • TensorFlow • OpenCV • TensorRT • ONNX • FAISS • YOLO v8/v11/v26 • DETECTRON2 • PyTorch • TensorFlow • OpenCV • TensorRT • ONNX • FAISS •</span>
          <span className="font-mono text-[0.75rem] text-text-tertiary mx-4">YOLO v8/v11/v26 • DETECTRON2 • PyTorch • TensorFlow • OpenCV • TensorRT • ONNX • FAISS • YOLO v8/v11/v26 • DETECTRON2 • PyTorch • TensorFlow • OpenCV • TensorRT • ONNX • FAISS •</span>
        </div>
        <div className="flex whitespace-nowrap animate-marquee-reverse w-max">
          <span className="font-mono text-[0.75rem] text-text-tertiary mx-4">DOCKER • KUBERNETES • AWS • NVIDIA A100 • JETSON NANO • LANGCHAIN • RAG • FastAPI • DOCKER • KUBERNETES • AWS • NVIDIA A100 • JETSON NANO • LANGCHAIN • RAG • FastAPI •</span>
          <span className="font-mono text-[0.75rem] text-text-tertiary mx-4">DOCKER • KUBERNETES • AWS • NVIDIA A100 • JETSON NANO • LANGCHAIN • RAG • FastAPI • DOCKER • KUBERNETES • AWS • NVIDIA A100 • JETSON NANO • LANGCHAIN • RAG • FastAPI •</span>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-tertiary animate-bounce"
      >
        <ArrowDown size={20} />
      </motion.div>
    </section>
  );
}
