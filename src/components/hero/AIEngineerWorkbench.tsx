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
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={reduceMotion ? { pathLength: 1, opacity: 0.3 } : { pathLength: [0.08, 1, 0.08], opacity: [0.08, 0.5, 0.08] }}
              transition={reduceMotion ? { duration: 0 } : { duration: 4.1 + i * 0.25, delay: i * 0.12, repeat: Infinity, ease: 'easeInOut' }}
            />
            {!reduceMotion && (
              <motion.circle
                r="0.7"
                fill={i % 2 === 0 ? '#06D6A0' : '#3B82F6'}
                cx={x1}
                cy={y1}
                initial={{ cx: x1, cy: y1, opacity: 0 }}
                animate={{ cx: [x1, x2], cy: [y1, y2], opacity: [0, 1, 0] }}
                transition={{ duration: 2.8 + i * 0.2, delay: 0.4 + i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </g>
        ))}
      </svg>

      <motion.div
        className="absolute left-0 top-[10%] w-[68%] rounded-2xl border border-border-subtle bg-bg-primary/75 backdrop-blur-md shadow-glow-sm overflow-hidden"
        initial={reduceMotion ? false : { opacity: 0, y: 18, rotate: -2 }}
        animate={{ opacity: 1, y: reduceMotion ? 0 : [0, -5, 0], rotate: -2 }}
        transition={reduceMotion ? { duration: 0 } : { opacity: { duration: 0.5, delay: 0.15 }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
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
              animate={reduceMotion ? { opacity: 1 } : { opacity: [0.48, 1, 0.48] }}
              transition={reduceMotion ? { duration: 0 } : { duration: 2.5, delay: i * 0.28, repeat: Infinity, ease: 'easeInOut' }}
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
        animate={
          reduceMotion
            ? { opacity: 1, scale: 1 }
            : {
                opacity: 1,
                scale: [1, 1.04, 1],
                boxShadow: ['0 0 24px rgba(6,214,160,0.14)', '0 0 46px rgba(6,214,160,0.32)', '0 0 24px rgba(6,214,160,0.14)'],
              }
        }
        transition={reduceMotion ? { duration: 0 } : { opacity: { duration: 0.5, delay: 0.35 }, scale: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }, boxShadow: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <motion.div
          className="absolute inset-4 rounded-2xl border border-dashed border-accent/25"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-8 rounded-2xl border border-blue/20"
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />
        <BrainCircuit size={48} className="relative z-10 text-accent" strokeWidth={1.5} />
      </motion.div>

      <motion.div
        className="absolute right-0 bottom-[12%] w-[52%] rounded-2xl border border-border-subtle bg-bg-primary/70 backdrop-blur-md p-4 overflow-hidden"
        initial={reduceMotion ? false : { opacity: 0, y: 18, rotate: 2 }}
        animate={{ opacity: 1, y: reduceMotion ? 0 : [0, 5, 0], rotate: 2 }}
        transition={reduceMotion ? { duration: 0 } : { opacity: { duration: 0.5, delay: 0.45 }, y: { duration: 5.4, repeat: Infinity, ease: 'easeInOut' } }}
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
            animate={{ pathLength: reduceMotion ? 1 : [0.15, 1, 0.15] }}
            transition={reduceMotion ? { duration: 0 } : { duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          {[20, 62, 104, 142].map((x, i) => (
            <motion.circle
              key={x}
              cx={x}
              cy={[60, 45, 29, 18][i]}
              r="2.5"
              fill={i % 2 === 0 ? '#06D6A0' : '#3B82F6'}
              animate={reduceMotion ? { opacity: 0.8, scale: 1 } : { opacity: [0.35, 1, 0.35], scale: [0.8, 1.3, 0.8] }}
              transition={reduceMotion ? { duration: 0 } : { duration: 2.4, delay: i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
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
              animate={reduceMotion ? { opacity: 1 } : { opacity: [0.36, 1, 0.36] }}
              transition={reduceMotion ? { duration: 0 } : { duration: 2.8, delay: i * 0.38, repeat: Infinity, ease: 'easeInOut' }}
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
          animate={reduceMotion ? { scale: 1, opacity: 0.6 } : { scale: [0.7, 1.45, 0.7], opacity: [0.35, 1, 0.35] }}
          transition={reduceMotion ? { duration: 0 } : { duration: 2.6, delay: port.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </motion.div>
  );
}
