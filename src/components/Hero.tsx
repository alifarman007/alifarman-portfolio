import { motion } from 'framer-motion';
import { ArrowDown, BrainCircuit, Code2, Cpu, Download, Terminal } from 'lucide-react';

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

        {/* Right Column - Hero Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="lg:col-span-5 relative h-[400px] lg:h-[600px] w-full flex items-center justify-center"
        >
          {/* HERO ANIMATION SWITCH:
              Current: <AIEngineerWorkbench />
              Previous versions are preserved below.
              To go back manually, comment the current component and uncomment the old one. */}
          <AIEngineerWorkbench />
          {/*
          <NeuralArchitectureStack />
          <HolographicAIEngine />
          <AdaptiveIntelligenceField />
          <LegacyHeroNeuralViz />
          */}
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

function AIEngineerWorkbench() {
  const codeLines = [
    { text: 'model = build_transformer()', color: 'text-accent' },
    { text: 'batch = dataloader.next()', color: 'text-text-secondary' },
    { text: 'loss = train_step(batch)', color: 'text-blue' },
    { text: 'endpoint.serve(model)', color: 'text-amber' },
  ];

  const terminalLines = [
    'compile graph',
    'optimize weights',
    'ship inference',
  ];

  const ports = [
    { x: 64, y: 26, delay: 0.2 },
    { x: 82, y: 43, delay: 0.55 },
    { x: 68, y: 68, delay: 0.85 },
    { x: 38, y: 74, delay: 0.35 },
  ];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative w-full max-w-[500px] h-[430px] sm:h-[500px]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_44%,rgba(6,214,160,0.16)_0%,rgba(59,130,246,0.08)_34%,transparent_70%)]" />
      <div className="absolute inset-4 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:34px_34px] opacity-45 [mask-image:radial-gradient(circle,black_0%,transparent_72%)]" />

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {[
          [34, 35, 70, 39],
          [70, 39, 76, 67],
          [34, 35, 34, 73],
          [34, 73, 76, 67],
          [70, 39, 50, 83],
        ].map(([x1, y1, x2, y2], i) => (
          <g key={`${x1}-${y1}-${x2}-${y2}`}>
            <motion.line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={i % 2 === 0 ? '#06D6A0' : '#3B82F6'}
              strokeWidth="0.22"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0.08, 1, 0.08], opacity: [0.08, 0.5, 0.08] }}
              transition={{ duration: 4.1 + i * 0.25, delay: i * 0.12, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              r="0.7"
              fill={i % 2 === 0 ? '#06D6A0' : '#3B82F6'}
              cx={x1}
              cy={y1}
              animate={{ cx: [x1, x2], cy: [y1, y2], opacity: [0, 1, 0] }}
              transition={{ duration: 2.8 + i * 0.2, delay: 0.4 + i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
            />
          </g>
        ))}
      </svg>

      <motion.div
        className="absolute left-0 top-[10%] w-[68%] rounded-2xl border border-border-subtle bg-bg-primary/75 backdrop-blur-md shadow-glow-sm overflow-hidden"
        initial={{ opacity: 0, y: 18, rotate: -2 }}
        animate={{ opacity: 1, y: [0, -5, 0], rotate: -2 }}
        transition={{ opacity: { duration: 0.5, delay: 0.15 }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-[0.7rem] text-text-tertiary">
            <Code2 size={14} className="text-accent" />
            model.py
          </div>
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose/80" />
            <span className="h-2 w-2 rounded-full bg-amber/80" />
            <span className="h-2 w-2 rounded-full bg-accent/80" />
          </div>
        </div>
        <div className="space-y-3 px-4 py-4">
          {codeLines.map((line, i) => (
            <motion.div
              key={line.text}
              className="flex items-center gap-3"
              animate={{ opacity: [0.48, 1, 0.48] }}
              transition={{ duration: 2.5, delay: i * 0.28, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="w-4 text-right font-mono text-[0.62rem] text-text-tertiary">{i + 1}</span>
              <span className={`font-mono text-[0.68rem] sm:text-[0.74rem] ${line.color}`}>{line.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="absolute right-[2%] top-[21%] h-40 w-40 rounded-3xl border border-accent/30 bg-bg-primary/70 backdrop-blur-md flex items-center justify-center shadow-glow-md"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{
          opacity: 1,
          scale: [1, 1.04, 1],
          boxShadow: ['0 0 24px rgba(6,214,160,0.14)', '0 0 46px rgba(6,214,160,0.32)', '0 0 24px rgba(6,214,160,0.14)'],
        }}
        transition={{ opacity: { duration: 0.5, delay: 0.35 }, scale: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }, boxShadow: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <motion.div
          className="absolute inset-4 rounded-2xl border border-dashed border-accent/25"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-8 rounded-2xl border border-blue/20"
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />
        <BrainCircuit size={48} className="relative z-10 text-accent" strokeWidth={1.5} />
      </motion.div>

      <motion.div
        className="absolute right-0 bottom-[12%] w-[52%] rounded-2xl border border-border-subtle bg-bg-primary/70 backdrop-blur-md p-4 overflow-hidden"
        initial={{ opacity: 0, y: 18, rotate: 2 }}
        animate={{ opacity: 1, y: [0, 5, 0], rotate: 2 }}
        transition={{ opacity: { duration: 0.5, delay: 0.45 }, y: { duration: 5.4, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <div className="mb-4 flex items-center gap-2 font-mono text-[0.68rem] text-text-tertiary">
          <Cpu size={14} className="text-blue" />
          train.curve
        </div>
        <svg className="h-24 w-full" viewBox="0 0 160 88" preserveAspectRatio="none">
          <path d="M0 68 C24 60 31 48 49 52 C72 58 72 32 94 36 C119 40 119 17 160 16" fill="none" stroke="rgba(100,116,139,0.35)" strokeWidth="2" />
          <motion.path
            d="M0 68 C24 60 31 48 49 52 C72 58 72 32 94 36 C119 40 119 17 160 16"
            fill="none"
            stroke="#06D6A0"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0.15, 1, 0.15] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          {[20, 62, 104, 142].map((x, i) => (
            <motion.circle
              key={x}
              cx={x}
              cy={[60, 45, 29, 18][i]}
              r="2.5"
              fill={i % 2 === 0 ? '#06D6A0' : '#3B82F6'}
              animate={{ opacity: [0.35, 1, 0.35], scale: [0.8, 1.3, 0.8] }}
              transition={{ duration: 2.4, delay: i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </svg>
      </motion.div>

      <motion.div
        className="absolute left-[4%] bottom-[15%] w-[58%] rounded-2xl border border-border-subtle bg-bg-primary/80 backdrop-blur-md overflow-hidden"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <div className="flex items-center gap-2 border-b border-border-subtle px-4 py-2 font-mono text-[0.68rem] text-text-tertiary">
          <Terminal size={14} className="text-accent" />
          runtime.log
        </div>
        <div className="space-y-2 px-4 py-3">
          {terminalLines.map((line, i) => (
            <motion.div
              key={line}
              className="flex items-center gap-2 font-mono text-[0.65rem] text-text-secondary"
              animate={{ opacity: [0.36, 1, 0.36] }}
              transition={{ duration: 2.8, delay: i * 0.38, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>{line}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {ports.map((port) => (
        <motion.span
          key={`${port.x}-${port.y}`}
          className="absolute h-2 w-2 rounded-full bg-accent"
          style={{
            left: `${port.x}%`,
            top: `${port.y}%`,
            boxShadow: '0 0 14px rgba(6,214,160,0.75)',
          }}
          animate={{ scale: [0.7, 1.45, 0.7], opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2.6, delay: port.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </motion.div>
  );
}

function NeuralArchitectureStack() {
  const layers = [
    { y: 16, width: 62, depth: 0, delay: 0 },
    { y: 28, width: 74, depth: 1, delay: 0.12 },
    { y: 40, width: 86, depth: 2, delay: 0.24 },
    { y: 52, width: 78, depth: 3, delay: 0.36 },
    { y: 64, width: 66, depth: 4, delay: 0.48 },
  ];

  const layerNodes = [
    [18, 38, 58, 80],
    [13, 29, 47, 66, 87],
    [10, 24, 38, 52, 67, 82],
    [16, 35, 54, 74, 90],
    [22, 43, 63, 84],
  ];

  const traces = [
    { top: 22, left: 6, width: 26, delay: 0.1 },
    { top: 34, left: 70, width: 22, delay: 0.7 },
    { top: 48, left: 2, width: 18, delay: 1.1 },
    { top: 72, left: 67, width: 28, delay: 0.35 },
  ];

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative w-full max-w-[470px] aspect-square"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,214,160,0.14)_0%,rgba(59,130,246,0.08)_32%,transparent_70%)]" />
      <div className="absolute inset-x-[12%] top-[8%] h-[84%] rounded-[40%] border border-accent/10" />
      <div className="absolute inset-x-[20%] top-[15%] h-[70%] rounded-[44%] border border-blue/10" />

      <motion.div
        className="absolute left-[12%] right-[12%] top-[12%] bottom-[12%] rounded-3xl border border-border-subtle/60 bg-bg-primary/10 backdrop-blur-[1px]"
        animate={{ opacity: [0.24, 0.42, 0.24] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 100 100" preserveAspectRatio="none">
        {layers.slice(0, -1).map((layer, layerIndex) =>
          layerNodes[layerIndex].map((x, nodeIndex) => {
            const nextNodes = layerNodes[layerIndex + 1];
            const nextX = nextNodes[Math.min(nodeIndex, nextNodes.length - 1)];
            const y1 = layer.y + 5;
            const y2 = layers[layerIndex + 1].y + 5;

            return (
              <motion.line
                key={`${layerIndex}-${nodeIndex}`}
                x1={x}
                y1={y1}
                x2={nextX}
                y2={y2}
                stroke={nodeIndex % 2 === 0 ? '#06D6A0' : '#3B82F6'}
                strokeWidth="0.18"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0.1, 1, 0.1], opacity: [0.04, 0.32, 0.04] }}
                transition={{
                  duration: 3.8 + layerIndex * 0.35,
                  delay: layerIndex * 0.14 + nodeIndex * 0.05,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            );
          })
        )}
      </svg>

      <div className="absolute inset-0" style={{ perspective: 900 }}>
        {layers.map((layer, layerIndex) => (
          <motion.div
            key={layer.y}
            className="absolute left-1/2 h-[54px]"
            style={{
              top: `${layer.y}%`,
              width: `${layer.width}%`,
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{
              opacity: [0.52, 0.86, 0.52],
              y: [0, layerIndex % 2 === 0 ? -5 : 5, 0],
            }}
            transition={{
              opacity: { duration: 3.2, delay: layer.delay, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: 4.6, delay: layer.delay, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <div
              className="relative h-full w-full rounded-xl border border-accent/20 bg-bg-primary/50 backdrop-blur-sm overflow-hidden"
              style={{
                transform: 'translateX(-50%) rotateX(58deg) rotateZ(-11deg)',
                boxShadow: `0 ${10 + layer.depth * 3}px ${24 + layer.depth * 5}px rgba(6,214,160,${0.08 + layer.depth * 0.015})`,
              }}
            >
              <div className="absolute inset-0 rounded-xl bg-[linear-gradient(90deg,transparent,rgba(6,214,160,0.12),transparent)]" />
              <motion.div
                className="absolute inset-y-0 left-0 w-1/3 rounded-xl bg-gradient-to-r from-transparent via-accent/25 to-transparent"
                animate={{ x: ['-80%', '260%'] }}
                transition={{
                  duration: 2.6,
                  delay: layer.delay,
                  repeat: Infinity,
                  repeatDelay: 0.6,
                  ease: 'easeInOut',
                }}
              />
              {layerNodes[layerIndex].map((x, nodeIndex) => (
                <motion.span
                  key={x}
                  className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-accent"
                  style={{
                    left: `${x}%`,
                    boxShadow: '0 0 12px rgba(6,214,160,0.65)',
                  }}
                  animate={{ scale: [0.75, 1.35, 0.75], opacity: [0.35, 1, 0.35] }}
                  transition={{
                    duration: 2.4,
                    delay: layer.delay + nodeIndex * 0.08,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="absolute left-[18%] right-[18%] bottom-[12%] h-24 rounded-2xl border border-border-subtle bg-bg-primary/55 backdrop-blur-sm overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:100%_18px]" />
        {['model.forward(x)', 'loss.backward()', 'optimizer.step()'].map((line, i) => (
          <motion.div
            key={line}
            className="relative z-10 mx-4 flex h-8 items-center gap-3 border-b border-border-subtle/70 last:border-b-0"
            animate={{ opacity: [0.38, 0.9, 0.38] }}
            transition={{ duration: 2.6, delay: i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[0.62rem] text-text-secondary">{line}</span>
          </motion.div>
        ))}
      </div>

      {traces.map((trace) => (
        <motion.div
          key={`${trace.top}-${trace.left}`}
          className="absolute h-px bg-gradient-to-r from-transparent via-accent to-transparent"
          style={{
            top: `${trace.top}%`,
            left: `${trace.left}%`,
            width: `${trace.width}%`,
          }}
          animate={{ opacity: [0, 0.6, 0], x: [0, 12, 0] }}
          transition={{ duration: 3.4, delay: trace.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </motion.div>
  );
}

function HolographicAIEngine() {
  const spokes = [
    [50, 50, 25, 21],
    [50, 50, 76, 24],
    [50, 50, 86, 50],
    [50, 50, 74, 78],
    [50, 50, 46, 88],
    [50, 50, 20, 70],
    [50, 50, 14, 43],
    [50, 50, 42, 15],
  ];

  const terminals = [
    { x: 25, y: 21, delay: 0.1 },
    { x: 76, y: 24, delay: 0.35 },
    { x: 86, y: 50, delay: 0.6 },
    { x: 74, y: 78, delay: 0.25 },
    { x: 46, y: 88, delay: 0.7 },
    { x: 20, y: 70, delay: 0.45 },
    { x: 14, y: 43, delay: 0.8 },
    { x: 42, y: 15, delay: 0.55 },
  ];

  const rings = [
    { size: 58, duration: 22, opacity: 'border-accent/25' },
    { size: 72, duration: 30, opacity: 'border-blue/20' },
    { size: 86, duration: 38, opacity: 'border-accent/15' },
  ];

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative w-full max-w-[470px] aspect-square"
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(6,214,160,0.18)_0%,rgba(59,130,246,0.08)_30%,transparent_68%)]" />
      <div className="absolute inset-8 rounded-full bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:32px_32px] opacity-35 [mask-image:radial-gradient(circle,black_0%,transparent_70%)]" />

      {rings.map((ring, i) => (
        <div
          key={ring.size}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ width: `${ring.size}%`, height: `${ring.size}%` }}
        >
          <motion.div
            className={`relative h-full w-full rounded-full border ${ring.opacity}`}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: ring.duration, repeat: Infinity, ease: 'linear' }}
          >
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-glow-sm" />
            <span className="absolute bottom-[14%] right-[8%] h-1.5 w-1.5 rounded-full bg-blue shadow-glow-sm" />
          </motion.div>
        </div>
      ))}

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <radialGradient id="hero-core-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00FFB3" stopOpacity="0.9" />
            <stop offset="48%" stopColor="#06D6A0" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#06D6A0" stopOpacity="0" />
          </radialGradient>
        </defs>

        <motion.circle
          cx="50"
          cy="50"
          r="16"
          fill="url(#hero-core-gradient)"
          animate={{ r: [14, 18, 14], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {spokes.map(([x1, y1, x2, y2], i) => (
          <g key={`${x2}-${y2}`}>
            <motion.line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={i % 3 === 0 ? '#3B82F6' : '#06D6A0'}
              strokeWidth="0.26"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0.08, 1, 0.08], opacity: [0.06, 0.48, 0.06] }}
              transition={{
                duration: 4.4 + i * 0.16,
                delay: i * 0.08,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.circle
              r="0.72"
              fill={i % 3 === 0 ? '#3B82F6' : '#06D6A0'}
              cx={x1}
              cy={y1}
              animate={{ cx: [x1, x2], cy: [y1, y2], opacity: [0, 1, 0] }}
              transition={{
                duration: 2.8 + i * 0.1,
                delay: 0.4 + i * 0.18,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </g>
        ))}

        <motion.path
          d="M22 50 C34 34, 66 34, 78 50 C66 66, 34 66, 22 50Z"
          fill="none"
          stroke="#06D6A0"
          strokeWidth="0.25"
          strokeLinecap="round"
          animate={{ opacity: [0.08, 0.42, 0.08] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M50 22 C66 34, 66 66, 50 78 C34 66, 34 34, 50 22Z"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="0.22"
          strokeLinecap="round"
          animate={{ opacity: [0.08, 0.34, 0.08] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        />
      </svg>

      <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          className="absolute inset-0 rounded-3xl border border-accent/30 bg-bg-primary/35 backdrop-blur-[3px]"
          animate={{ rotate: [45, 405], boxShadow: ['0 0 18px rgba(6,214,160,0.16)', '0 0 48px rgba(6,214,160,0.34)', '0 0 18px rgba(6,214,160,0.16)'] }}
          transition={{ rotate: { duration: 24, repeat: Infinity, ease: 'linear' }, boxShadow: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' } }}
        />
        <motion.div
          className="absolute inset-7 rounded-2xl bg-accent"
          animate={{ scale: [0.82, 1.08, 0.82], opacity: [0.55, 0.95, 0.55] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ boxShadow: '0 0 26px rgba(6,214,160,0.7)' }}
        />
      </div>

      {terminals.map((terminal, i) => (
        <div
          key={`${terminal.x}-${terminal.y}`}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${terminal.x}%`, top: `${terminal.y}%` }}
        >
          <motion.div
            className="h-2.5 w-2.5 rounded-full border border-accent/40 bg-bg-primary"
            animate={{ scale: [0.85, 1.45, 0.85], opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 3.4, delay: terminal.delay, repeat: Infinity, ease: 'easeInOut' }}
            style={{ boxShadow: '0 0 14px rgba(6,214,160,0.55)' }}
          />
        </div>
      ))}

      <motion.div
        className="absolute left-[8%] right-[8%] top-1/2 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
        animate={{ opacity: [0.05, 0.45, 0.05], scaleX: [0.72, 1, 0.72] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[13%] left-1/2 h-16 w-px -translate-x-1/2 bg-gradient-to-b from-accent/60 to-transparent"
        animate={{ opacity: [0.05, 0.5, 0.05], scaleY: [0.55, 1, 0.55] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      />
    </motion.div>
  );
}

function AdaptiveIntelligenceField() {
  const nodes = [
    { x: 19, y: 49, size: 5, delay: 0.1 },
    { x: 28, y: 30, size: 4, delay: 0.35 },
    { x: 42, y: 21, size: 6, delay: 0.55 },
    { x: 57, y: 34, size: 4, delay: 0.25 },
    { x: 71, y: 23, size: 5, delay: 0.75 },
    { x: 83, y: 44, size: 6, delay: 0.45 },
    { x: 72, y: 63, size: 4, delay: 0.65 },
    { x: 58, y: 75, size: 5, delay: 0.3 },
    { x: 39, y: 68, size: 4, delay: 0.85 },
    { x: 27, y: 81, size: 5, delay: 0.5 },
    { x: 88, y: 73, size: 4, delay: 0.95 },
  ];

  const paths = [
    [19, 49, 28, 30],
    [28, 30, 42, 21],
    [42, 21, 57, 34],
    [57, 34, 71, 23],
    [71, 23, 83, 44],
    [83, 44, 72, 63],
    [72, 63, 58, 75],
    [58, 75, 39, 68],
    [39, 68, 27, 81],
    [19, 49, 39, 68],
    [28, 30, 57, 34],
    [57, 34, 72, 63],
    [42, 21, 72, 63],
    [39, 68, 83, 44],
    [58, 75, 88, 73],
  ];

  const attractor = { x: 58, y: 49 };

  return (
    <motion.div
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative w-full max-w-[460px] aspect-square"
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_58%_49%,rgba(6,214,160,0.18)_0%,rgba(59,130,246,0.08)_28%,transparent_64%)] blur-sm" />
      <div className="absolute inset-[12%] rounded-full border border-accent/10" />
      <div className="absolute inset-[24%] rounded-full border border-blue/10" />

      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {paths.map(([x1, y1, x2, y2], i) => (
          <g key={`${x1}-${y1}-${x2}-${y2}`}>
            <motion.line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={i % 4 === 0 ? '#3B82F6' : '#06D6A0'}
              strokeWidth="0.24"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0.15, 1, 0.15], opacity: [0.08, 0.42, 0.08] }}
              transition={{
                duration: 4.8 + (i % 5) * 0.28,
                delay: i * 0.06,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.circle
              r="0.62"
              fill={i % 4 === 0 ? '#3B82F6' : '#06D6A0'}
              cx={x1}
              cy={y1}
              animate={{ cx: [x1, x2], cy: [y1, y2], opacity: [0, 0.95, 0] }}
              transition={{
                duration: 2.9 + (i % 4) * 0.25,
                delay: 0.5 + i * 0.14,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </g>
        ))}
      </svg>

      <motion.div
        className="absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/30 bg-bg-primary/30 backdrop-blur-[2px]"
        style={{ left: `${attractor.x}%`, top: `${attractor.y}%` }}
        animate={{
          boxShadow: [
            '0 0 18px rgba(6,214,160,0.12)',
            '0 0 46px rgba(6,214,160,0.28)',
            '0 0 18px rgba(6,214,160,0.12)',
          ],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          className="absolute inset-3 rounded-full border border-dashed border-accent/25"
          animate={{ rotate: 360 }}
          transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-8 rounded-full bg-accent"
          animate={{ scale: [0.8, 1.12, 0.8], opacity: [0.45, 0.9, 0.45] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ boxShadow: '0 0 20px rgba(6,214,160,0.65)' }}
        />
      </motion.div>

      {nodes.map((node, i) => (
        <div
          key={`${node.x}-${node.y}`}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            width: node.size,
            height: node.size,
          }}
        >
          <motion.div
            className="h-full w-full rounded-full bg-accent"
            style={{
              boxShadow: '0 0 16px rgba(6,214,160,0.65)',
            }}
            animate={{
              scale: [1, 1.55, 1],
              opacity: [0.42, 1, 0.42],
              x: [0, i % 2 === 0 ? 4 : -4, 0],
              y: [0, i % 3 === 0 ? -5 : 5, 0],
            }}
            transition={{
              duration: 3.6 + (i % 4) * 0.35,
              delay: node.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      ))}

      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${attractor.x}%`,
            top: `${attractor.y}%`,
            width: 130 + i * 54,
            height: 130 + i * 54,
          }}
        >
          <motion.div
            className="h-full w-full rounded-full border border-accent/20"
            animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.08, 0.28, 0.08] }}
            transition={{
              duration: 5.2 + i * 0.55,
              delay: i * 0.35,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      ))}
    </motion.div>
  );
}

function LegacyHeroNeuralViz() {
  return (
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
  );
}
