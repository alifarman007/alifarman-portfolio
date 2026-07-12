import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { RotateCcw, TerminalSquare } from 'lucide-react';

interface TraceLine {
  head: string;
  body: string;
  meta?: string;
  tone: string;
}

const LINES: TraceLine[] = [
  { head: '▸ task', body: 'process supplier chalan #4821', tone: 'text-text-primary' },
  { head: '⚙ plan', body: 'extract → validate → reconcile', tone: 'text-text-secondary' },
  { head: '→ tool', body: 'bangla_ocr(page_1)', meta: '243ms', tone: 'text-blue' },
  { head: '← ok', body: '14 fields extracted · conf 0.96', tone: 'text-accent' },
  { head: '→ tool', body: 'vector_search("supplier 4821")', meta: '88ms', tone: 'text-blue' },
  { head: '← ok', body: '3 chunks retrieved · reranked', tone: 'text-accent' },
  { head: '⚠ guard', body: 'amount mismatch (2.4%) → human review', tone: 'text-amber' },
  { head: '✓ done', body: '4.1s · 2 tool calls · 1 escalation', tone: 'text-accent-glow' },
];

const LINE_MS = 350;

/**
 * Terminal replay of a real production agent run. Types line-by-line once
 * when scrolled into view, then rests in the completed state (no infinite
 * loop — motion budget). Reduced motion renders the completed state.
 */
export default function AgentTrace() {
  const reduceMotion = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const [count, setCount] = useState(0);
  const timerRef = useRef(0);

  const playing = !reduceMotion && count > 0 && count < LINES.length;
  const done = reduceMotion || count >= LINES.length;

  const play = useCallback(() => {
    window.clearInterval(timerRef.current);
    setCount(1);
    timerRef.current = window.setInterval(() => {
      setCount((c) => {
        if (c + 1 >= LINES.length) window.clearInterval(timerRef.current);
        return c + 1;
      });
    }, LINE_MS);
  }, []);

  useEffect(() => {
    if (inView && !reduceMotion && count === 0) play();
    return () => window.clearInterval(timerRef.current);
  }, [inView, reduceMotion, count, play]);

  const visible = reduceMotion ? LINES.length : count;

  return (
    <div
      ref={ref}
      className="spotlight-card rounded-2xl border border-border-subtle bg-bg-primary/75 backdrop-blur-md overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-[0.7rem] text-text-tertiary">
          <TerminalSquare size={14} className="text-accent" />
          agent-run.log
        </div>
        <div className="flex items-center gap-3">
          {done && !reduceMotion && (
            <button
              onClick={play}
              className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-wider text-text-tertiary hover:text-accent border border-border-subtle hover:border-accent/50 rounded px-2 py-0.5 transition-colors"
            >
              <RotateCcw size={10} />
              replay
            </button>
          )}
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose/80" />
            <span className="h-2 w-2 rounded-full bg-amber/80" />
            <span className="h-2 w-2 rounded-full bg-accent/80" />
          </div>
        </div>
      </div>

      <div className="px-4 py-4 min-h-[248px]" aria-label="Example agent run trace">
        {LINES.slice(0, visible).map((line, i) => (
          <div key={line.head + line.body} className="flex items-baseline gap-3 py-[3px] font-mono text-[0.7rem] sm:text-[0.75rem] leading-relaxed">
            <span className={`w-16 shrink-0 ${line.tone}`}>{line.head}</span>
            <span className="text-text-secondary">
              {line.body}
              {playing && i === visible - 1 && (
                <span className="ml-1 inline-block w-[7px] h-[13px] translate-y-[2px] bg-accent animate-pulse" aria-hidden />
              )}
            </span>
            {line.meta && <span className="ml-auto text-text-tertiary shrink-0">{line.meta}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
