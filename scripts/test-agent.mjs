// Local sanity tests for the Ask-My-Agent pipeline (run with tsx):
// 1. BM25 retrieval quality for the four suggested prompts.
// 2. api/agent.ts handler logic: GET mode probe, offline POST, validation,
//    rate limiting — all without a network call (no keys set).
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rankBM25 } from '../src/lib/bm25.ts';
import handler from '../api/agent.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const corpus = JSON.parse(readFileSync(path.join(here, '..', 'public', 'agent', 'corpus.json'), 'utf8'));

console.log(`corpus: ${corpus.length} chunks\n— retrieval —`);
const prompts = [
  "What's his RAG stack?",
  '26 cameras at 30 FPS — how?',
  'What did he build for banks?',
  'Is he open to relocation?',
];
for (const q of prompts) {
  const top = rankBM25(q, corpus, 5);
  console.log(`Q: ${q}`);
  for (const { chunk, score } of top.slice(0, 3)) {
    console.log(`   ${score.toFixed(2)}  [${chunk.id}] ${chunk.source} :: ${chunk.text.slice(0, 70)}…`);
  }
}

// — handler tests (offline: ensure no keys leak in from the environment) —
delete process.env.GROQ_API_KEY;
delete process.env.GEMINI_API_KEY;

function mockRes() {
  const res = {
    code: 0,
    data: undefined,
    headers: {},
    setHeader(n, v) {
      this.headers[n] = v;
    },
    status(c) {
      this.code = c;
      return this;
    },
    json(d) {
      this.data = d;
    },
  };
  return res;
}

console.log('\n— api/agent handler (offline) —');
let res = mockRes();
await handler({ method: 'GET', headers: {} }, res);
console.log(`GET probe: ${res.code} ${JSON.stringify(res.data)} (expect mode offline)`);

res = mockRes();
await handler({ method: 'POST', headers: {}, body: { query: 'test', chunks: [] } }, res);
console.log(`POST no-key: ${res.code} ${JSON.stringify(res.data)} (expect mode offline)`);

res = mockRes();
await handler({ method: 'DELETE', headers: {} }, res);
console.log(`DELETE: ${res.code} (expect 405)`);

// Validation + rate limit only apply when a provider is configured; fake one
// and stub fetch so no network call happens.
process.env.GROQ_API_KEY = 'test-key';
globalThis.fetch = async () =>
  new Response(JSON.stringify({ choices: [{ message: { content: 'Alif built X [c2] and Y [c9].' } }] }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });

res = mockRes();
await handler({ method: 'POST', headers: {}, body: { query: '' } }, res);
console.log(`POST empty query: ${res.code} (expect 400)`);

res = mockRes();
await handler(
  {
    method: 'POST',
    headers: { 'x-forwarded-for': '1.2.3.4' },
    body: {
      query: 'what did he build?',
      chunks: [
        { id: 'c2', text: 'chunk two' },
        { id: 'c5', text: 'chunk five' },
      ],
      history: [{ role: 'user', content: 'hi' }],
    },
  },
  res
);
console.log(
  `POST stubbed groq: ${res.code} answer="${res.data?.answer}" usedChunkIds=${JSON.stringify(res.data?.usedChunkIds)} (expect ["c2"] — c9 filtered as not sent)`
);

let limited = 0;
for (let i = 0; i < 12; i++) {
  const r = mockRes();
  await handler(
    { method: 'POST', headers: { 'x-forwarded-for': '9.9.9.9' }, body: { query: 'q', chunks: [] } },
    r
  );
  if (r.code === 429) limited++;
}
console.log(`rate limit: ${limited} of 12 rapid calls got 429 (expect 2)`);
