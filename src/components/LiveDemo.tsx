import { useCallback, useRef, useState, type DragEvent } from 'react';
import { Play, Upload } from 'lucide-react';
import ortWasmUrl from 'onnxruntime-web/ort-wasm-simd-threaded.wasm?url';
import type { InferenceSession } from 'onnxruntime-web';

const MODEL_URL = '/models/yolov8n.onnx';
const MODEL_SIZE_MB = '3.5';
const INPUT_SIZE = 640;
const CONF_THRESHOLD = 0.25;
const IOU_THRESHOLD = 0.45;

const BOX_COLORS = ['#06D6A0', '#3B82F6', '#F59E0B'];

// COCO-80 class names (YOLOv8n output order)
const CLASSES = [
  'person', 'bicycle', 'car', 'motorcycle', 'airplane', 'bus', 'train', 'truck', 'boat',
  'traffic light', 'fire hydrant', 'stop sign', 'parking meter', 'bench', 'bird', 'cat',
  'dog', 'horse', 'sheep', 'cow', 'elephant', 'bear', 'zebra', 'giraffe', 'backpack',
  'umbrella', 'handbag', 'tie', 'suitcase', 'frisbee', 'skis', 'snowboard', 'sports ball',
  'kite', 'baseball bat', 'baseball glove', 'skateboard', 'surfboard', 'tennis racket',
  'bottle', 'wine glass', 'cup', 'fork', 'knife', 'spoon', 'bowl', 'banana', 'apple',
  'sandwich', 'orange', 'broccoli', 'carrot', 'hot dog', 'pizza', 'donut', 'cake', 'chair',
  'couch', 'potted plant', 'bed', 'dining table', 'toilet', 'tv', 'laptop', 'mouse',
  'remote', 'keyboard', 'cell phone', 'microwave', 'oven', 'toaster', 'sink',
  'refrigerator', 'book', 'clock', 'vase', 'scissors', 'teddy bear', 'hair drier',
  'toothbrush',
];

const PRESETS = [
  { id: 'street', label: 'Street scene', src: '/demo/street.webp' },
  { id: 'shelf', label: 'Retail shelf', src: '/demo/shelf.webp' },
  { id: 'crowd', label: 'Crowd', src: '/demo/crowd.webp' },
];

interface Detection {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  classId: number;
  score: number;
}

type Phase = 'idle' | 'loading' | 'ready' | 'running' | 'failed';

let ortModule: typeof import('onnxruntime-web/wasm') | null = null;
let session: InferenceSession | null = null;

function iou(a: Detection, b: Detection): number {
  const x1 = Math.max(a.x1, b.x1);
  const y1 = Math.max(a.y1, b.y1);
  const x2 = Math.min(a.x2, b.x2);
  const y2 = Math.min(a.y2, b.y2);
  const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
  const areaA = (a.x2 - a.x1) * (a.y2 - a.y1);
  const areaB = (b.x2 - b.x1) * (b.y2 - b.y1);
  return inter / (areaA + areaB - inter);
}

function nms(dets: Detection[]): Detection[] {
  const sorted = [...dets].sort((a, b) => b.score - a.score);
  const kept: Detection[] = [];
  for (const det of sorted) {
    if (kept.length >= 100) break;
    if (kept.every((k) => k.classId !== det.classId || iou(k, det) <= IOU_THRESHOLD)) {
      kept.push(det);
    }
  }
  return kept;
}

export default function LiveDemo() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [log, setLog] = useState<string[]>([]);
  const [footer, setFooter] = useState('');
  const [detCount, setDetCount] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const appendLog = useCallback((line: string) => {
    setLog((prev) => [...prev.slice(-7), line]);
  }, []);

  const initialize = useCallback(async () => {
    if (phase !== 'idle' && phase !== 'failed') return;
    setPhase('loading');
    setLog([]);
    try {
      appendLog('> loading onnxruntime-web…');
      const ort = await import('onnxruntime-web/wasm');
      ortModule = ort;
      ort.env.wasm.wasmPaths = { wasm: ortWasmUrl };
      ort.env.wasm.numThreads = 1;

      appendLog(`> fetching yolov8n.onnx (${MODEL_SIZE_MB} MB, int8)…`);
      session = await ort.InferenceSession.create(MODEL_URL, {
        executionProviders: ['wasm'],
      });

      appendLog('> creating wasm session… ok');
      const warmStart = performance.now();
      const zeros = new ort.Tensor(
        'float32',
        new Float32Array(3 * INPUT_SIZE * INPUT_SIZE),
        [1, 3, INPUT_SIZE, INPUT_SIZE]
      );
      await session.run({ images: zeros });
      appendLog(`> warmup inference: ${Math.round(performance.now() - warmStart)} ms`);
      appendLog('> ready — pick an image below');
      setPhase('ready');
    } catch (err) {
      console.error(err);
      appendLog('> wasm init failed');
      setPhase('failed');
    }
  }, [phase, appendLog]);

  const detect = useCallback(
    async (src: string, revoke = false) => {
      if (!session || !ortModule) return;
      setPhase('running');
      setFooter('');
      try {
        const img = new Image();
        img.decoding = 'async';
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error('image load failed'));
          img.src = src;
        });

        // Letterbox into 640x640
        const scale = Math.min(INPUT_SIZE / img.naturalWidth, INPUT_SIZE / img.naturalHeight);
        const w = Math.round(img.naturalWidth * scale);
        const h = Math.round(img.naturalHeight * scale);
        const padX = (INPUT_SIZE - w) / 2;
        const padY = (INPUT_SIZE - h) / 2;

        const pre = document.createElement('canvas');
        pre.width = INPUT_SIZE;
        pre.height = INPUT_SIZE;
        const pctx = pre.getContext('2d', { willReadFrequently: true })!;
        pctx.fillStyle = '#727272';
        pctx.fillRect(0, 0, INPUT_SIZE, INPUT_SIZE);
        pctx.drawImage(img, padX, padY, w, h);
        const { data } = pctx.getImageData(0, 0, INPUT_SIZE, INPUT_SIZE);

        const n = INPUT_SIZE * INPUT_SIZE;
        const input = new Float32Array(3 * n);
        for (let i = 0; i < n; i++) {
          input[i] = data[i * 4] / 255;
          input[n + i] = data[i * 4 + 1] / 255;
          input[2 * n + i] = data[i * 4 + 2] / 255;
        }

        const tensor = new ortModule.Tensor('float32', input, [1, 3, INPUT_SIZE, INPUT_SIZE]);
        const start = performance.now();
        const results = await session.run({ images: tensor });
        const ms = Math.round(performance.now() - start);

        // Output [1, 84, 8400]: 4 box coords + 80 class scores, transposed
        const out = results[session.outputNames[0]];
        const outData = out.data as Float32Array;
        const anchors = out.dims[2];

        const raw: Detection[] = [];
        for (let i = 0; i < anchors; i++) {
          let best = 0;
          let bestId = -1;
          for (let c = 0; c < CLASSES.length; c++) {
            const s = outData[(4 + c) * anchors + i];
            if (s > best) {
              best = s;
              bestId = c;
            }
          }
          if (best < CONF_THRESHOLD) continue;
          const cx = outData[i];
          const cy = outData[anchors + i];
          const bw = outData[2 * anchors + i];
          const bh = outData[3 * anchors + i];
          raw.push({
            x1: (cx - bw / 2 - padX) / scale,
            y1: (cy - bh / 2 - padY) / scale,
            x2: (cx + bw / 2 - padX) / scale,
            y2: (cy + bh / 2 - padY) / scale,
            classId: bestId,
            score: best,
          });
        }
        const dets = nms(raw);

        // Draw
        const canvas = canvasRef.current!;
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0);
        const lw = Math.max(2, Math.round(img.naturalWidth / 400));
        ctx.font = `${Math.max(12, Math.round(img.naturalWidth / 70))}px "JetBrains Mono", monospace`;
        ctx.textBaseline = 'top';
        for (const det of dets) {
          const color = BOX_COLORS[det.classId % BOX_COLORS.length];
          ctx.strokeStyle = color;
          ctx.lineWidth = lw;
          ctx.strokeRect(det.x1, det.y1, det.x2 - det.x1, det.y2 - det.y1);
          const label = `${CLASSES[det.classId]} ${(det.score * 100).toFixed(0)}%`;
          const tw = ctx.measureText(label).width;
          const th = Math.max(14, Math.round(img.naturalWidth / 60));
          const ly = Math.max(0, det.y1 - th);
          ctx.fillStyle = 'rgba(5, 8, 16, 0.85)';
          ctx.fillRect(det.x1, ly, tw + 10, th);
          ctx.fillStyle = color;
          ctx.fillText(label, det.x1 + 5, ly + 2);
        }

        setDetCount(dets.length);
        setFooter(
          `inference: ${ms} ms · ${dets.length} objects · runtime: onnxruntime-web (wasm) · this same optimization discipline runs on Jetson at the edge`
        );
        setPhase('ready');
      } catch (err) {
        console.error(err);
        appendLog('> inference failed on this image');
        setPhase('ready');
      } finally {
        if (revoke) URL.revokeObjectURL(src);
      }
    },
    [appendLog]
  );

  const onFile = useCallback(
    (file: File | undefined | null) => {
      if (!file || !file.type.startsWith('image/') || phase !== 'ready') return;
      detect(URL.createObjectURL(file), true);
    },
    [detect, phase]
  );

  const onDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      onFile(e.dataTransfer.files?.[0]);
    },
    [onFile]
  );

  return (
    <div className="glass-card overflow-hidden">
      {/* Terminal header */}
      <div className="flex items-center justify-between border-b border-border-subtle px-5 py-3">
        <div className="flex items-center gap-2 font-mono text-[0.75rem] text-text-tertiary">
          <span className="h-2 w-2 rounded-full bg-rose/80" />
          <span className="h-2 w-2 rounded-full bg-amber/80" />
          <span className="h-2 w-2 rounded-full bg-accent/80" />
          <span className="ml-3">edge-inference.demo</span>
        </div>
        <span className="font-mono text-[0.6875rem] text-text-tertiary uppercase tracking-wider hidden sm:inline">
          runs locally · nothing uploaded
        </span>
      </div>

      <div className="p-5 md:p-8">
        {phase === 'idle' && (
          <div className="flex flex-col items-start gap-4">
            <p className="font-sans text-[0.9375rem] text-text-secondary max-w-xl">
              Nothing has loaded yet — your network tab is clean. Click below to fetch the
              {` ${MODEL_SIZE_MB} MB `}quantized model and spin up a WASM inference session.
            </p>
            <button
              onClick={initialize}
              className="h-12 px-8 rounded-full bg-accent text-accent-ink font-sans font-semibold flex items-center gap-2 hover:-translate-y-[1px] hover:shadow-glow-md transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <Play size={17} />
              Initialize model
            </button>
          </div>
        )}

        {phase === 'failed' && (
          <div className="font-sans text-[0.9375rem] text-text-secondary max-w-xl space-y-4">
            <p>
              This browser couldn't start the WASM runtime — some in-app browsers and older
              devices block it. The same model runs happily on Jetson hardware; try a desktop
              browser to see it here.
            </p>
            <button
              onClick={initialize}
              className="h-11 px-6 rounded-full border border-accent text-accent font-sans font-medium hover:bg-accent/10 transition-all duration-300"
            >
              Try again
            </button>
          </div>
        )}

        {log.length > 0 && phase !== 'idle' && (
          <div aria-live="polite" className="rounded-xl border border-border-subtle bg-bg-void/70 px-4 py-3 mb-6 space-y-1">
            {log.map((line, i) => (
              <div key={`${i}-${line}`} className="font-mono text-[0.75rem] text-text-secondary">
                <span className="text-accent-dim">{line.slice(0, 1)}</span>
                {line.slice(1)}
              </div>
            ))}
            {(phase === 'loading' || phase === 'running') && (
              <div className="font-mono text-[0.75rem] text-accent">&gt; working…</div>
            )}
          </div>
        )}

        {(phase === 'ready' || phase === 'running') && (
          <>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  disabled={phase === 'running'}
                  onClick={() => detect(preset.src)}
                  className="group relative rounded-lg overflow-hidden border border-border-subtle hover:border-accent/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent transition-colors disabled:opacity-50"
                >
                  <img src={preset.src} alt={preset.label} className="h-16 w-24 object-cover" loading="lazy" />
                  <span className="absolute inset-x-0 bottom-0 bg-bg-void/80 font-mono text-[0.625rem] text-text-primary uppercase tracking-wider py-0.5 text-center">
                    {preset.label}
                  </span>
                </button>
              ))}

              <label
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={onDrop}
                className={`h-16 px-5 rounded-lg border border-dashed flex items-center gap-2 cursor-pointer font-mono text-[0.6875rem] uppercase tracking-wider transition-colors focus-within:border-accent focus-within:text-accent focus-within:outline focus-within:outline-2 focus-within:outline-accent ${
                  dragOver
                    ? 'border-accent text-accent bg-accent/5'
                    : 'border-border-active text-text-tertiary hover:border-accent/50 hover:text-text-secondary'
                }`}
              >
                <Upload size={15} />
                drop / browse
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    onFile(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>

            <div className="rounded-xl overflow-hidden border border-border-subtle bg-bg-void/50">
              {detCount === null && (
                <div className="flex items-center justify-center h-48 font-mono text-[0.8125rem] text-text-tertiary">
                  {phase === 'running' ? '> running inference…' : '> pick a preset or drop an image'}
                </div>
              )}
              <canvas
                ref={canvasRef}
                className={`w-full h-auto ${detCount === null ? 'hidden' : ''}`}
                aria-label="Detection results"
              />
            </div>

            {footer && (
              <div className="mt-4 font-mono text-[0.6875rem] md:text-[0.75rem] text-text-tertiary leading-relaxed">
                <span className="text-accent">$</span> {footer}
              </div>
            )}

            <div className="mt-3 font-mono text-[0.625rem] text-text-tertiary/70">
              preset photos: Wikimedia Commons — CC BY-SA 4.0 (PattayaPatrol, Wolfmann) · CC BY 2.0 (R. Ashworth)
            </div>
          </>
        )}
      </div>
    </div>
  );
}
