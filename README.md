# alifarman.vercel.app

Personal portfolio of Alif Arman — AI Engineer at Sysnova, Dhaka, Bangladesh.
A single-page site covering production AI systems (computer vision, NLP/RAG,
document AI, edge deployment), flagship case studies with architecture
diagrams, publications, and a live in-browser YOLOv8 object-detection demo
running on onnxruntime-web — no server, nothing uploaded.

## Stack

- React 19 + TypeScript (strict), Vite 6
- Tailwind CSS 4
- framer-motion, Lenis (smooth scroll)
- onnxruntime-web + an int8-quantized YOLOv8n (3.5 MB) for the live demo

## Run locally

```bash
npm install
npm run dev
```

`npm run build` produces the production bundle, `npm run preview` serves it,
`npm run lint` type-checks, and `npm run og` regenerates `public/og.png`
from `assets/og-source.svg`.

## Deploy

Deployed on Vercel — pushes to `main` go live. No environment variables
required.

## Fonts

Clash Display and Satoshi are self-hosted under the ITF Free Font License
(via Fontshare); JetBrains Mono under the SIL Open Font License 1.1.
Details in `public/fonts/LICENSE.txt`.
