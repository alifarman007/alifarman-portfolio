import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Code2, Cpu, Terminal } from 'lucide-react';

export default function AIEngineerWorkbench() {
  const reduceMotion = useReducedMotion();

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
      whileHover={reduceMotion ? undefined : { y: -4 }}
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
          <motion.line
            key={`${x1}-${y1}-${x2}-${y2}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={i % 2 === 0 ? '#06D6A0' : '#3B82F6'}
            strokeWidth="0.22"
            strokeLinecap="round"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.35 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 1.1, delay: 0.5 + i * 0.12, ease: 'easeOut' }}
          />
        ))}
      </svg>

      <motion.div
        className="absolute left-0 top-[10%] w-[68%] rounded-2xl border border-border-subtle bg-bg-primary/75 backdrop-blur-md shadow-glow-sm overflow-hidden"
        style={{ rotate: -2 }}
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.15 }}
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
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.4 + i * 0.14 }}
            >
              <span className="w-4 text-right font-mono text-[0.62rem] text-text-tertiary">{i + 1}</span>
              <span className={`font-mono text-[0.68rem] sm:text-[0.74rem] ${line.color}`}>{line.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="absolute right-[2%] top-[21%] h-40 w-40 rounded-3xl border border-accent/30 bg-bg-primary/70 backdrop-blur-md flex items-center justify-center shadow-glow-md"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.35 }}
      >
        <div className="absolute inset-4 rounded-2xl border border-dashed border-accent/25" />
        <div className="absolute inset-8 rounded-2xl border border-blue/20" />
        <BrainCircuit size={48} className="relative z-10 text-accent" strokeWidth={1.5} />
      </motion.div>

      <motion.div
        className="absolute right-0 bottom-[12%] w-[52%] rounded-2xl border border-border-subtle bg-bg-primary/70 backdrop-blur-md p-4 overflow-hidden"
        style={{ rotate: 2 }}
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.45 }}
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
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 1.4, delay: 0.7, ease: 'easeOut' }}
          />
          {[20, 62, 104, 142].map((x, i) => (
            <motion.circle
              key={x}
              cx={x}
              cy={[60, 45, 29, 18][i]}
              r="2.5"
              fill={i % 2 === 0 ? '#06D6A0' : '#3B82F6'}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.3, delay: 0.9 + i * 0.15 }}
            />
          ))}
        </svg>
      </motion.div>

      <motion.div
        className="absolute left-[4%] bottom-[15%] w-[58%] rounded-2xl border border-border-subtle bg-bg-primary/80 backdrop-blur-md overflow-hidden"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.6 }}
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
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.75 + i * 0.16 }}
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
          initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.7, scale: 1 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.5 + port.delay }}
        />
      ))}
    </motion.div>
  );
}
