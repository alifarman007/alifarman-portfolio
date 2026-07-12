import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { rankBM25, tokenize, type Chunk } from '../../lib/bm25';
import { stats } from '../../data/stats';
import useSpotlight from '../useSpotlight';

const SUGGESTIONS = [
  "What's his RAG stack?",
  '26 cameras at 30 FPS — how?',
  'What did he build for banks?',
  'Is he open to relocation?',
];

const SESSION_CAP = 20;
const COUNT_KEY = 'agent-msg-count';

type Mode = 'unknown' | 'online' | 'offline';

interface UserMsg {
  role: 'user';
  text: string;
}

interface AgentMsg {
  role: 'agent';
  trace: string[];
  text?: string;
  usedIds?: string[];
  retrieved?: Chunk[];
  offline?: boolean;
  error?: string;
}

type Msg = UserMsg | AgentMsg;

// Module-level caches: corpus + provider probe happen once per page life,
// and only after the first interaction.
let corpusPromise: Promise<Chunk[]> | null = null;
const loadCorpus = () =>
  (corpusPromise ??= fetch('/agent/corpus.json').then((r) => {
    if (!r.ok) throw new Error('corpus fetch failed');
    return r.json() as Promise<Chunk[]>;
  }));

let modePromise: Promise<Mode> | null = null;
const probeMode = () =>
  (modePromise ??= fetch('/api/agent')
    .then((r) => (r.ok ? r.json() : { mode: 'offline' }))
    .then((d: { mode?: string }) => (d.mode === 'online' ? 'online' : 'offline') as Mode)
    .catch(() => 'offline' as Mode));

function readCount(): number {
  try {
    return Number(window.sessionStorage.getItem(COUNT_KEY)) || 0;
  } catch {
    return 0;
  }
}

function ChunkCard({ chunk }: { chunk: Chunk }) {
  return (
    <div className="rounded-lg border border-border-subtle bg-bg-void/50 px-3 py-2.5">
      <div className="font-mono text-[0.625rem] uppercase tracking-wider text-accent-dim mb-1">
        [{chunk.id}] {chunk.source}
      </div>
      <p className="font-sans text-[0.8125rem] text-text-secondary leading-relaxed">{chunk.text}</p>
    </div>
  );
}

function AgentAnswer({ msg, corpus }: { msg: AgentMsg; corpus: Chunk[] }) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div>
      {msg.trace.length > 0 && (
        <div className="font-mono text-[0.6875rem] text-text-tertiary leading-relaxed mb-2">
          {msg.trace.join('  →  ')}
        </div>
      )}

      {msg.error && <p className="font-mono text-[0.8125rem] text-amber">{msg.error}</p>}

      {msg.offline && (
        <div className="space-y-2.5">
          <p className="font-mono text-[0.8125rem] text-amber">
            generation offline — showing raw retrieval
          </p>
          {(msg.retrieved ?? []).map((c) => (
            <div key={c.id}>
              <ChunkCard chunk={c} />
            </div>
          ))}
        </div>
      )}

      {msg.text && (
        <>
          <p className="font-sans text-[0.9375rem] text-text-secondary leading-relaxed">
            {msg.text.split(/(\[c\d+\])/g).map((part, i) => {
              const m = part.match(/^\[(c\d+)\]$/);
              if (!m) return <span key={i}>{part}</span>;
              const id = m[1];
              return (
                <button
                  key={i}
                  onClick={() => toggle(id)}
                  aria-expanded={expanded.has(id)}
                  aria-label={`Show source chunk ${id}`}
                  className="mx-0.5 font-mono text-[0.75em] text-accent hover:text-accent-glow align-baseline"
                >
                  [{id}]
                </button>
              );
            })}
          </p>
          {expanded.size > 0 && (
            <div className="mt-3 space-y-2.5">
              {corpus
                .filter((c) => expanded.has(c.id))
                .map((c) => (
                  <div key={c.id}>
                    <ChunkCard chunk={c} />
                  </div>
                ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function AskMyAgent() {
  const spotlightRef = useSpotlight<HTMLDivElement>();
  const [mode, setMode] = useState<Mode>('unknown');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [live, setLive] = useState<AgentMsg | null>(null);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [count, setCount] = useState(0);
  const [corpus, setCorpus] = useState<Chunk[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCount(readCount());
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, live]);

  const capped = count >= SESSION_CAP;

  const send = useCallback(
    async (raw: string) => {
      const q = raw.trim().slice(0, 500);
      if (!q || pending || capped) return;

      setPending(true);
      setInput('');
      setMsgs((m) => [...m, { role: 'user', text: q }]);
      const nextCount = readCount() + 1;
      try {
        window.sessionStorage.setItem(COUNT_KEY, String(nextCount));
      } catch {
        /* private mode */
      }
      setCount(nextCount);

      let draft: AgentMsg = { role: 'agent', trace: [] };
      setLive(draft);
      const step = (s: string) => {
        draft = { ...draft, trace: [...draft.trace, s] };
        setLive(draft);
      };

      try {
        const [chunks, probedMode] = await Promise.all([loadCorpus(), probeMode()]);
        setCorpus(chunks);
        setMode(probedMode);

        // Rewrite: fold the previous user turn into short follow-up queries.
        const rw0 = performance.now();
        const prevUser = [...msgs].reverse().find((m): m is UserMsg => m.role === 'user');
        const retrievalQuery = prevUser && tokenize(q).length < 4 ? `${prevUser.text} ${q}` : q;
        step(`rewrite (history-aware · ${Math.round(performance.now() - rw0)}ms)`);

        const r0 = performance.now();
        const ranked = rankBM25(retrievalQuery, chunks, 5);
        step(`retrieve (bm25 · ${ranked.length} chunks · ${Math.max(1, Math.round(performance.now() - r0))}ms)`);

        if (probedMode === 'online') {
          const history = msgs.slice(-4).flatMap((m) => {
            if (m.role === 'user') return [{ role: 'user' as const, content: m.text }];
            if (m.text) return [{ role: 'assistant' as const, content: m.text }];
            return [];
          });
          const r = await fetch('/api/agent', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              query: q,
              chunks: ranked.map(({ chunk }) => ({ id: chunk.id, text: chunk.text })),
              history,
            }),
          });
          const data = (await r.json()) as {
            answer?: string;
            usedChunkIds?: string[];
            ms?: number;
            model?: string;
            mode?: string;
            error?: string;
          };
          if (data.mode === 'offline') {
            setMode('offline');
            step('generate (offline — no key configured)');
            draft = { ...draft, offline: true, retrieved: ranked.slice(0, 3).map((s) => s.chunk) };
          } else if (!r.ok || !data.answer) {
            draft = { ...draft, error: data.error ?? 'generation failed — try again shortly' };
          } else {
            step(`generate (${data.model ?? 'llm'} · ${data.ms ?? 0}ms)`);
            draft = { ...draft, text: data.answer, usedIds: data.usedChunkIds };
          }
        } else {
          step('generate (offline — no key configured)');
          draft = { ...draft, offline: true, retrieved: ranked.slice(0, 3).map((s) => s.chunk) };
        }
      } catch {
        draft = {
          ...draft,
          error: "something broke on my side — the retrieval index couldn't load. Refresh and try again.",
        };
      }

      setLive(null);
      setMsgs((m) => [...m, draft]);
      setPending(false);
    },
    [msgs, pending, capped]
  );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const showIntro = msgs.length === 0 && !live;

  return (
    <div ref={spotlightRef}>
      <div className="glass-card spotlight-card overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-5 py-3">
          <span className="font-mono text-[0.6875rem] sm:text-[0.75rem] text-text-tertiary uppercase tracking-wider">
            AGENT v1 · grounded on {stats.systemsBuilt} production systems
          </span>
          <span className="flex items-center gap-2 font-mono text-[0.625rem] uppercase tracking-wider shrink-0">
            <span className="relative flex h-2 w-2" aria-hidden>
              {mode !== 'unknown' && (
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    mode === 'online' ? 'bg-status-pulse' : 'bg-amber'
                  }`}
                />
              )}
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  mode === 'online' ? 'bg-accent' : mode === 'offline' ? 'bg-amber' : 'bg-text-tertiary'
                }`}
              />
            </span>
            <span className={mode === 'online' ? 'text-accent' : mode === 'offline' ? 'text-amber' : 'text-text-tertiary'}>
              {mode === 'online' ? 'online' : mode === 'offline' ? 'retrieval-only' : 'standby'}
            </span>
          </span>
        </div>

        <div className="p-5 md:p-6">
          {/* Conversation */}
          <div
            ref={scrollRef}
            data-lenis-prevent
            aria-live="polite"
            className="min-h-[280px] max-h-[420px] overflow-y-auto pr-1 space-y-5"
          >
            {showIntro && (
              <div>
                <p className="font-sans text-[0.9375rem] text-text-secondary leading-relaxed mb-5">
                  Every answer runs the pipeline on the diagram above: BM25 retrieval over this
                  site's real content, grounded generation, citations you can open. Try one:
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="px-3 py-1.5 rounded-full border border-border-subtle bg-bg-surface font-mono text-[0.75rem] text-text-secondary hover:border-accent/50 hover:text-accent transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {[...msgs, ...(live ? [live] : [])].map((msg, i) =>
              msg.role === 'user' ? (
                <div key={i} className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[0.8125rem] text-accent shrink-0">❯</span>
                  <p className="font-sans text-[0.9375rem] text-text-primary leading-relaxed">{msg.text}</p>
                </div>
              ) : (
                <div key={i}>
                  <AgentAnswer msg={msg} corpus={corpus} />
                </div>
              )
            )}

            {pending && live && live.trace.length === 0 && (
              <div className="font-mono text-[0.6875rem] text-text-tertiary">…</div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={onSubmit} className="mt-5 pt-4 border-t border-border-subtle flex items-center gap-3">
            <label htmlFor="agent-input" className="sr-only">
              Ask the portfolio agent a question
            </label>
            <input
              id="agent-input"
              type="text"
              value={input}
              maxLength={500}
              disabled={pending || capped}
              onChange={(e) => setInput(e.target.value)}
              placeholder={capped ? 'session limit reached — email me instead' : 'Ask about the RAG stack, edge deployment, availability…'}
              className="flex-1 h-11 rounded-lg border border-border-subtle bg-bg-void/60 px-3 font-sans text-[0.9375rem] text-text-primary placeholder:text-text-tertiary focus:border-accent/60 focus:outline-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={pending || capped || input.trim().length === 0}
              aria-label="Send question"
              className="h-11 w-11 shrink-0 rounded-lg bg-accent text-accent-ink flex items-center justify-center hover:bg-accent-glow transition-colors disabled:opacity-40 disabled:hover:bg-accent"
            >
              <Send size={17} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
