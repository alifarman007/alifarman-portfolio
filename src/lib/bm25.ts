export interface Chunk {
  id: string;
  source: string;
  text: string;
}

export interface Scored {
  chunk: Chunk;
  score: number;
}

// Light plural folding so "cameras" matches "camera", "banks" matches "bank".
const fold = (t: string) => (t.length > 3 && t.endsWith('s') && !t.endsWith('ss') ? t.slice(0, -1) : t);

export const tokenize = (s: string): string[] =>
  (s.toLowerCase().match(/[a-z0-9]+/g) ?? []).map(fold);

/** Classic BM25 (k1=1.5, b=0.75) over a small in-memory corpus. */
export function rankBM25(query: string, chunks: Chunk[], topK = 5, k1 = 1.5, b = 0.75): Scored[] {
  const docs = chunks.map((c) => tokenize(c.text));
  const N = docs.length;
  if (N === 0) return [];
  const avgLen = docs.reduce((sum, d) => sum + d.length, 0) / N;

  const df = new Map<string, number>();
  const tfs = docs.map((doc) => {
    const tf = new Map<string, number>();
    for (const term of doc) tf.set(term, (tf.get(term) ?? 0) + 1);
    for (const term of tf.keys()) df.set(term, (df.get(term) ?? 0) + 1);
    return tf;
  });

  const qTerms = [...new Set(tokenize(query))];

  return chunks
    .map((chunk, i) => {
      let score = 0;
      for (const term of qTerms) {
        const tf = tfs[i].get(term) ?? 0;
        if (tf === 0) continue;
        const n = df.get(term) ?? 0;
        const idf = Math.log((N - n + 0.5) / (n + 0.5) + 1);
        score += (idf * tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * docs[i].length) / avgLen));
      }
      return { chunk, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, z) => z.score - a.score)
    .slice(0, topK);
}
