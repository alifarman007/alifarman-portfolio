// Builds public/agent/corpus.json — the retrieval corpus for the Ask-My-Agent
// section. Products and case studies are derived from src/data/products.ts;
// About / Experience / Publications copy is mirrored below (keep in sync with
// the corresponding components when their copy changes).
// Run with tsx (imports a .ts module): npm run corpus
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { products } from '../src/data/products.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(here, '..', 'public', 'agent');

const raw = [];
const add = (source, text) => {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length > 400) {
    console.warn(`chunk > 400 chars (${clean.length}) from ${source}: ${clean.slice(0, 60)}…`);
  }
  raw.push({ source, text: clean });
};

// ── Products (derived) ────────────────────────────────────────────────────
for (const p of products) {
  const metrics = (p.metrics ?? []).map((m) => `${m.label}: ${m.value}`).join(', ');
  add(
    `product: ${p.title}`,
    `${p.title} — ${p.category}${p.client ? `, built for ${p.client}` : ''} (${p.status.toLowerCase()}). ${p.description}${metrics ? ` Key numbers: ${metrics}.` : ''}`
  );
  if (p.caseStudy) {
    const decisions = p.caseStudy.decisions
      .map((d) => `${d.choice} over ${d.over} (${d.because})`)
      .join('; ');
    add(
      `case study: ${p.title}`,
      `${p.title} case study. Problem: ${p.caseStudy.problem} Impact: ${p.caseStudy.impact.map((i) => `${i.value} ${i.label}`).join(', ')}.`
    );
    add(`case study: ${p.title}`, `${p.title} — key decisions: ${decisions}.`);
  }
}

// ── About (mirrors src/components/About.tsx) ──────────────────────────────
add(
  'about',
  'Alif Arman started his career soldering circuits and programming microcontrollers. That hardware foundation taught him that the entire system matters, not just the model.'
);
add(
  'about',
  'Today Alif leads a team of 7 engineers at Sysnova building AI systems that process 26 camera feeds simultaneously, read Bangla handwriting better than Google OCR, and power enterprise chatbots across 13,000+ document knowledge bases. He makes all architecture decisions — from model selection to whether to deploy on a Jetson Nano or an H100.'
);
add(
  'about',
  "Alif's work spans computer vision, NLP, RAG and agentic LLM systems, document AI, and conversational AI. The common thread: he doesn't just build models, he builds products."
);

// ── Experience (mirrors src/components/Experience.tsx) ────────────────────
add(
  'experience: Sysnova',
  'Since Feb 2025 Alif is the lead AI Engineer at Sysnova Information Systems, architecting and deploying the full AI product portfolio and leading a team of 7 engineers. Highlights: 26 camera feeds at 30 FPS with 98% accuracy, Bangla OCR at 92% (beats Google & AWS), RAG chatbot over a 13,000+ document knowledge base, CV security systems for 3 clients, Chinese-Bangla neural machine translation.'
);
add(
  'experience: Dekko Isho Group',
  'From Sep 2020 to Feb 2025 Alif worked at Dekko Isho Group, rising from Junior R&D Engineer to Embedded & Machine Learning Engineer: YOLO models on edge devices for factory monitoring, ML inference on Jetson Nano and Raspberry Pi, and leading cross-functional hardware + software teams.'
);
add(
  'education',
  'Alif Arman holds a B.Sc. in Electrical & Electronic Engineering from Ahsanullah University of Science and Technology (AUST), class of 2020. Three-time robotics champion (LFR Technomania 18, Project Showcase Code War 18, Roborace Techfiesta 18); VP of the AUST EEE Society.'
);

// ── Publications (mirrors src/components/Publications.tsx) ────────────────
add(
  'publication: IEEE 2025',
  'IEEE 2025 publication: "Hybrid Deep Learning and Machine Learning Approach for Early Guava Disease Detection and Classification", IEEE Photonics Society Bangladesh Chapter — computer vision and deep learning applied to agriculture.'
);
add(
  'publication: Springer 2023',
  'Springer 2023 publication (TEHI 2023): "Design and Development of a NLP-Based Assistive Platform to Facilitate Smooth Transition from Bengali Regional to Colloquial Language" — NLP and Bengali language translation research.'
);

// ── Skills, stats, availability ───────────────────────────────────────────
add(
  'skills',
  'Stack: PyTorch, TensorFlow/Keras, ONNX, TensorRT, HuggingFace Transformers; YOLO v8/v11/v26, Detectron2, OpenCV; RAG, LangChain, FAISS, ChromaDB, agents, MCP, function calling, fine-tuning; OCR engines, Bangla OCR, table analysis.'
);
add(
  'skills',
  'Deployment stack: Docker, Kubernetes, FastAPI, REST APIs, CI/CD, model optimization; AWS (EC2, S3, SageMaker), GCP, on-prem GPU servers with NVIDIA A100/H100; edge computing on NVIDIA Jetson and Raspberry Pi; Python, C++, PostgreSQL.'
);
add(
  'stats',
  'Alif has shipped 18+ production AI systems over 6+ years, leads a team of 7 engineers, runs vision on 26 concurrent camera feeds at 30 FPS, and operates RAG over 13,000+ enterprise documents for 7 enterprise clients.'
);
add(
  'availability',
  'Alif Arman is open to AI Engineer roles — UAE / KSA onsite (he is relocation-ready) and remote worldwide. Also open to AI consulting, product development, and team collaboration. Best contact: email alifarman.3027@gmail.com or LinkedIn linkedin.com/in/alifarman07. Based in Dhaka, Bangladesh.'
);

const corpus = raw.map((c, i) => ({ id: `c${i + 1}`, ...c }));
mkdirSync(outDir, { recursive: true });
const json = JSON.stringify(corpus, null, 1);
writeFileSync(path.join(outDir, 'corpus.json'), json);
console.log(`corpus.json: ${corpus.length} chunks, ${(json.length / 1024).toFixed(1)} KB`);
