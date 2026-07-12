export interface ArchNode {
  id: string;
  label: string;
  sublabel?: string;
  icon: string;
  x: number;
  y: number;
  w?: number;
  tone?: 'accent' | 'blue' | 'amber';
}

export interface ArchEdge {
  from: string;
  to: string;
  tone?: 'accent' | 'blue' | 'amber';
}

export interface CaseStudy {
  problem: string;
  constraints: string[];
  decisions: { choice: string; over: string; because: string }[];
  impact: { value: string; label: string }[];
  architecture: { nodes: ArchNode[]; edges: ArchEdge[] };
}

export interface Product {
  id: string;
  num: string;
  title: string;
  category: string;
  status: 'COMPLETED' | 'IN DEVELOPMENT';
  client?: string;
  description: string;
  tech: string[];
  metrics?: { label: string; value: string }[];
  fullDescription?: string;
  roi?: string[];
  flagship?: boolean;
  caseStudy?: CaseStudy;
}

export const products: Product[] = [
  {
    id: '1',
    num: '01',
    title: 'AI Vision Counting Systems',
    category: 'Computer Vision',
    status: 'COMPLETED',
    client: 'Kazi Food',
    description: 'Real-time object counting from 26 concurrent camera feeds at 30 FPS with 98% accuracy. Chicken, egg, ice cream, frozen food counting across manufacturing facilities.',
    tech: ['YOLO v8/v11/v26', 'PyTorch', 'OpenCV', 'TensorRT', 'ONNX', 'FastAPI', 'Docker', 'NVIDIA GPU'],
    metrics: [
      { label: 'Accuracy', value: '98%' },
      { label: 'Cameras', value: '26' },
      { label: 'Processing', value: '30 FPS' }
    ],
    fullDescription: `Architected and deployed real-time AI counting systems processing 26 concurrent camera feeds at 30 FPS with 98% accuracy for production-line counting across multiple manufacturing facilities.

Systems Built:
● Chicken Counting
● Egg Counting
● People Counting
◐ Ice Cream (Kazi Food)
◐ Porota
◐ Frozen Food
◐ Polar Ice Cream & Box`,
    roi: [
      '95%+ reduction in counting errors',
      'Eliminated dedicated counting labor (2-4 staff/shift/line)',
      'Real-time production visibility',
      'Accurate yield and loss tracking'
    ],
    flagship: true,
    caseStudy: {
      problem: 'Kazi Food counted production output by hand — 2–4 staff per shift per line, with the error rates to match. The job: count chicken, eggs, and frozen products in real time from live cameras across multiple manufacturing facilities.',
      constraints: [
        '26 concurrent camera feeds at 30 FPS — no dropped frames',
        'Production-floor conditions: variable lighting, occlusion, high-speed belts',
        'On-prem NVIDIA GPUs — throughput per card is the budget',
        '98% accuracy required for yield and loss tracking'
      ],
      decisions: [
        { choice: 'TensorRT engines', over: 'raw PyTorch inference', because: '3× throughput on the same GPUs' },
        { choice: 'YOLOv8-class detectors', over: 'heavier two-stage models', because: '26 feeds × 30 FPS leaves no latency headroom' },
        { choice: 'frame-batch scheduling', over: 'per-stream loops', because: 'batching across cameras kept GPU utilization above 85%' }
      ],
      impact: [
        { value: '26', label: 'feeds @ 30FPS' },
        { value: '98%', label: 'accuracy' },
        { value: '0', label: 'manual counting staff' }
      ],
      architecture: {
        nodes: [
          { id: 'cams', label: '26 CAMERAS', sublabel: 'RTSP @ 30FPS', icon: 'video', x: 80, y: 60, tone: 'blue' },
          { id: 'batch', label: 'FRAME BATCHER', sublabel: 'scheduler', icon: 'layers', x: 80, y: 190, tone: 'amber' },
          { id: 'engine', label: 'YOLOv8 · TENSORRT', sublabel: 'GPU inference', icon: 'cpu', x: 280, y: 125, w: 150, tone: 'accent' },
          { id: 'track', label: 'TRACK + COUNT', sublabel: 'line logic', icon: 'scan', x: 470, y: 60, tone: 'accent' },
          { id: 'dash', label: 'LIVE DASHBOARD', sublabel: 'yield & loss', icon: 'chart', x: 470, y: 190, tone: 'blue' }
        ],
        edges: [
          { from: 'cams', to: 'batch', tone: 'blue' },
          { from: 'batch', to: 'engine', tone: 'amber' },
          { from: 'engine', to: 'track', tone: 'accent' },
          { from: 'track', to: 'dash', tone: 'accent' }
        ]
      }
    }
  },
  {
    id: '2',
    num: '02',
    title: 'AI Detection & Recognition',
    category: 'Computer Vision',
    status: 'COMPLETED',
    client: 'Multiple',
    description: 'Advanced object detection and recognition systems deployed across various environments for automated monitoring and analysis.',
    tech: ['YOLO', 'Detectron2', 'PyTorch', 'OpenCV'],
    metrics: [
      { label: 'Precision', value: '96.5%' },
      { label: 'Latency', value: '<50ms' }
    ],
    fullDescription: `Developed and deployed highly accurate object detection and recognition models tailored for diverse industrial environments. The system handles varying lighting conditions, occlusions, and high-speed motion to provide reliable automated monitoring.`,
    roi: [
      'Automated 24/7 monitoring capabilities',
      'Reduced manual inspection time by 80%',
      'Improved defect detection rates'
    ]
  },
  {
    id: '3',
    num: '03',
    title: 'AI OCR System',
    category: 'Document AI',
    status: 'COMPLETED',
    description: 'High-accuracy Optical Character Recognition system specialized for complex documents and regional languages.',
    tech: ['Tesseract', 'PyTorch', 'Custom CNN'],
    metrics: [
      { label: 'Accuracy', value: '99.2%' },
      { label: 'Speed', value: '2s/page' }
    ],
    fullDescription: `Engineered a robust OCR pipeline capable of extracting text from degraded, handwritten, and complex layout documents. The system includes custom-trained models for regional languages and specialized fonts, significantly outperforming off-the-shelf solutions.`,
    roi: [
      'Digitized over 1M+ legacy documents',
      'Reduced data entry costs by 90%',
      'Accelerated document processing turnaround time'
    ],
    flagship: true,
    caseStudy: {
      problem: 'Archives of degraded, handwritten, complex-layout Bangla documents that off-the-shelf OCR reads as noise. The goal: a pipeline accurate enough to digitize a million-plus legacy documents without an army of manual re-typers.',
      constraints: [
        'Bangla is low-resource — no off-the-shelf model reads it reliably',
        'Degraded scans, handwriting, specialized fonts',
        'Complex layouts: tables, multi-column, stamps',
        'Seconds per page to make 1M+ documents feasible'
      ],
      decisions: [
        { choice: 'custom fine-tuned recognition models', over: 'off-the-shelf OCR', because: 'generic engines fail on Bangla conjuncts and degraded print' },
        { choice: 'layout-aware parsing', over: 'raw text extraction', because: 'a table read row-by-row is data; read as a stream it is garbage' }
      ],
      impact: [
        { value: '99.2%', label: 'accuracy' },
        { value: '2s', label: 'per page' },
        { value: '1M+', label: 'documents digitized' }
      ],
      architecture: {
        nodes: [
          { id: 'scan', label: 'RAW SCANS', sublabel: 'degraded, mixed', icon: 'file', x: 80, y: 60, tone: 'blue' },
          { id: 'pre', label: 'PREPROCESS', sublabel: 'deskew · denoise', icon: 'wand', x: 80, y: 190, tone: 'amber' },
          { id: 'layout', label: 'LAYOUT ANALYSIS', sublabel: 'tables · columns', icon: 'layout', x: 280, y: 125, w: 145, tone: 'accent' },
          { id: 'ocr', label: 'FINE-TUNED OCR', sublabel: 'Bangla CNN', icon: 'brain', x: 470, y: 60, tone: 'accent' },
          { id: 'out', label: 'STRUCTURED TEXT', sublabel: 'validated output', icon: 'database', x: 470, y: 190, tone: 'blue' }
        ],
        edges: [
          { from: 'scan', to: 'pre', tone: 'blue' },
          { from: 'pre', to: 'layout', tone: 'amber' },
          { from: 'layout', to: 'ocr', tone: 'accent' },
          { from: 'ocr', to: 'out', tone: 'accent' }
        ]
      }
    }
  },
  {
    id: '4',
    num: '04',
    title: 'NID Detection & Identity Matching',
    category: 'Security',
    status: 'COMPLETED',
    description: 'Automated National ID card detection, data extraction, and facial matching for KYC processes.',
    tech: ['Computer Vision', 'OCR', 'FaceNet'],
    metrics: [
      { label: 'Match Rate', value: '99.8%' },
      { label: 'Processing', value: '<1s' }
    ],
    fullDescription: `Built an end-to-end eKYC solution that automatically detects National ID cards, extracts relevant text fields using OCR, and performs highly accurate facial matching between the ID photo and a live selfie. The system includes anti-spoofing and liveness detection.`,
    roi: [
      'Streamlined customer onboarding process',
      'Reduced manual verification overhead by 95%',
      'Prevented identity fraud attempts'
    ]
  },
  {
    id: '5',
    num: '05',
    title: 'AI Automation Systems',
    category: 'Automation',
    status: 'COMPLETED',
    description: 'End-to-end AI-driven automation pipelines for manufacturing and operational workflows.',
    tech: ['Python', 'IoT', 'Edge AI'],
    metrics: [
      { label: 'Uptime', value: '99.9%' },
      { label: 'Efficiency', value: '+40%' }
    ],
    fullDescription: `Designed and implemented comprehensive AI automation systems integrating IoT sensors, edge computing, and centralized analytics. The solution optimizes manufacturing workflows, predicts equipment maintenance needs, and automates quality control.`,
    roi: [
      'Increased overall production efficiency by 40%',
      'Reduced unplanned downtime by 60%',
      'Optimized resource allocation'
    ]
  },
  {
    id: '6',
    num: '06',
    title: 'AI Forecasting & Predictive Analytics',
    category: 'Analytics',
    status: 'COMPLETED',
    description: 'Time-series forecasting models for inventory, sales, and demand prediction.',
    tech: ['Prophet', 'XGBoost', 'Pandas'],
    metrics: [
      { label: 'MAPE', value: '<8%' },
      { label: 'Horizon', value: '12 Months' }
    ],
    fullDescription: `Developed advanced predictive analytics models utilizing historical data, seasonality, and external factors to forecast demand, sales, and inventory requirements. The system provides actionable insights through interactive dashboards.`,
    roi: [
      'Reduced excess inventory by 25%',
      'Improved supply chain planning accuracy',
      'Minimized stockout incidents'
    ]
  },
  {
    id: '7',
    num: '07',
    title: 'AI Access Management System',
    category: 'Security',
    status: 'COMPLETED',
    description: 'Vision-based access control system using facial recognition and behavioral analysis.',
    tech: ['Face Recognition', 'Edge AI', 'FastAPI'],
    metrics: [
      { label: 'Accuracy', value: '99.9%' },
      { label: 'Latency', value: '<200ms' }
    ],
    fullDescription: `Deployed a frictionless access management system utilizing edge-based facial recognition. The system handles high-throughput entry points, integrates with existing turnstiles, and includes anti-spoofing measures to ensure secure access.`,
    roi: [
      'Eliminated need for physical access cards',
      'Reduced entry bottleneck during peak hours',
      'Enhanced overall facility security'
    ]
  },
  {
    id: '8',
    num: '08',
    title: 'AI Security Anti-Theft System',
    category: 'Security',
    status: 'COMPLETED',
    description: 'Real-time anomaly detection for identifying suspicious behavior and potential theft incidents.',
    tech: ['Action Recognition', 'YOLO', 'DeepSORT'],
    metrics: [
      { label: 'Detection', value: 'Real-time' },
      { label: 'False Alarms', value: '<2%' }
    ],
    fullDescription: `Created an intelligent surveillance system that analyzes video feeds in real-time to detect anomalous behaviors indicative of theft or security breaches. The system automatically alerts security personnel with video snippets of the incident.`,
    roi: [
      'Significantly reduced inventory shrinkage',
      'Optimized security personnel deployment',
      'Provided actionable evidence for investigations'
    ]
  },
  {
    id: '9',
    num: '09',
    title: 'AI Shoplifting Detection',
    category: 'Security',
    status: 'IN DEVELOPMENT',
    client: 'Agora',
    description: 'Advanced behavioral analysis system for retail environments to detect and prevent shoplifting in real-time.',
    tech: ['Pose Estimation', 'Action Recognition', 'PyTorch'],
    metrics: [
      { label: 'Status', value: 'Beta' },
      { label: 'Coverage', value: '100% Aisles' }
    ],
    fullDescription: `Currently developing a specialized action recognition system for retail environments. By analyzing customer pose and interactions with products, the AI identifies potential shoplifting events (e.g., stashing items) and alerts store management instantly.`,
    roi: [
      'Proactive prevention of retail loss',
      'Reduced reliance on manual CCTV monitoring',
      'Improved store profitability'
    ]
  },
  {
    id: '10',
    num: '10',
    title: 'AI Asset Protection System',
    category: 'Security',
    status: 'IN DEVELOPMENT',
    client: 'Istanbul Hotel',
    description: 'Comprehensive asset tracking and protection system using distributed camera networks.',
    tech: ['Object Tracking', 'Re-ID', 'Edge AI'],
    metrics: [
      { label: 'Tracking', value: 'Multi-Camera' },
      { label: 'Alerts', value: '<1s' }
    ],
    fullDescription: `Building a distributed vision system to track high-value assets across a large hotel property. Utilizing object Re-Identification (Re-ID) across multiple non-overlapping camera views to ensure continuous monitoring and prevent unauthorized removal.`,
    roi: [
      'Prevention of high-value asset theft',
      'Automated inventory auditing',
      'Enhanced security posture'
    ]
  },
  {
    id: '11',
    num: '11',
    title: 'AI Ticket Syndicate Protection',
    category: 'Security',
    status: 'IN DEVELOPMENT',
    client: 'Babuland',
    description: 'Fraud detection system analyzing purchasing patterns and visual identification to prevent ticket syndication.',
    tech: ['Anomaly Detection', 'Computer Vision', 'Analytics'],
    metrics: [
      { label: 'Fraud Detection', value: 'Automated' }
    ],
    fullDescription: `Developing a hybrid AI system combining transactional anomaly detection with visual verification to identify and block ticket scalping syndicates. The system analyzes purchasing velocity, IP patterns, and on-site visual data to ensure fair access.`,
    roi: [
      'Protected revenue streams from scalpers',
      'Ensured fair ticket distribution to genuine customers',
      'Reduced customer complaints regarding ticket availability'
    ]
  },
  {
    id: '12',
    num: '12',
    title: 'AI Retail Visitor Analytics',
    category: 'Analytics',
    status: 'IN DEVELOPMENT',
    client: 'Gozayaan',
    description: 'Footfall counting, demographic analysis, and dwell time tracking for retail spaces.',
    tech: ['People Tracking', 'Demographics AI', 'Dashboards'],
    metrics: [
      { label: 'Insights', value: 'Real-time' },
      { label: 'Accuracy', value: '95%+' }
    ],
    fullDescription: `Creating a comprehensive retail analytics platform that processes CCTV feeds to extract actionable insights. Features include accurate footfall counting, demographic estimation (age/gender), heatmaps, and dwell time analysis to optimize store layouts.`,
    roi: [
      'Data-driven store layout optimization',
      'Improved conversion rate tracking',
      'Targeted marketing based on demographic insights'
    ]
  },
  {
    id: '13',
    num: '13',
    title: 'AI POS System',
    category: 'Computer Vision',
    status: 'IN DEVELOPMENT',
    client: 'BRAC Bank',
    description: 'Vision-integrated Point of Sale system for automated item recognition and checkout.',
    tech: ['Few-Shot Learning', 'Edge AI', 'Integration'],
    metrics: [
      { label: 'Checkout Speed', value: '3x Faster' }
    ],
    fullDescription: `Designing a next-generation Point of Sale system that uses computer vision to automatically identify items placed on the counter. Utilizing few-shot learning to easily add new products without extensive retraining, streamlining the checkout process.`,
    roi: [
      'Significantly reduced checkout queue times',
      'Minimized cashier scanning errors',
      'Enhanced customer shopping experience'
    ]
  },
  {
    id: '14',
    num: '14',
    title: 'AI Share of Voice Analytics',
    category: 'Computer Vision',
    status: 'IN DEVELOPMENT',
    client: 'BRAC Bank',
    description: 'Visual analytics system for tracking brand presence and share of voice in physical locations.',
    tech: ['Logo Detection', 'Analytics', 'Cloud AI'],
    metrics: [
      { label: 'Analysis', value: 'Automated' }
    ],
    fullDescription: `Developing a system to analyze images and video from physical locations to quantify brand visibility. The AI detects logos, measures their screen real estate, and calculates the physical "Share of Voice" compared to competitors.`,
    roi: [
      'Automated auditing of marketing campaigns',
      'Quantifiable metrics for physical brand presence',
      'Optimized placement strategies'
    ]
  },
  {
    id: '15',
    num: '15',
    title: 'AI Chat Agent / LLM Chatbot (RAG)',
    category: 'NLP & LLM',
    status: 'COMPLETED',
    client: 'Kazi Farms',
    description: 'Enterprise RAG chatbot operating over a 13,000+ document knowledge base for internal support.',
    tech: ['LangChain', 'FAISS', 'LLMs', 'RAG'],
    metrics: [
      { label: 'Documents', value: '13,000+' },
      { label: 'Response Time', value: '<2s' },
      { label: 'Accuracy', value: 'High' }
    ],
    fullDescription: `Architected and deployed an enterprise-grade Retrieval-Augmented Generation (RAG) chatbot. The system ingests and indexes over 13,000 internal documents, providing employees with instant, accurate, and source-cited answers to complex operational queries.`,
    roi: [
      'Reduced information retrieval time by 80%',
      'Decreased support ticket volume',
      'Accelerated employee onboarding'
    ],
    flagship: true,
    caseStudy: {
      problem: 'Kazi Farms teams were losing hours hunting answers across 13,000+ internal documents — policies, SOPs, operational reports. The task: instant, source-cited answers for employees, without shipping company data to a third party.',
      constraints: [
        '13,000+ heterogeneous documents — PDFs, scans, tables',
        'Every answer must cite its sources',
        'Company data stays inside the perimeter',
        'Sub-2-second responses for interactive use'
      ],
      decisions: [
        { choice: 'hybrid retrieval (BM25 + dense)', over: 'pure vector search', because: 'exact codes and part numbers die in embedding space' },
        { choice: 'structure-aware chunking', over: 'fixed-size chunks', because: 'tables and headers carry the meaning — cutting mid-boundary broke retrieval' },
        { choice: 'self-hosted inference', over: 'hosted LLM APIs', because: 'data control was a hard requirement' }
      ],
      impact: [
        { value: '13,000+', label: 'documents indexed' },
        { value: '<2s', label: 'response time' },
        { value: '80%', label: 'less retrieval time' }
      ],
      architecture: {
        nodes: [
          { id: 'docs', label: '13K DOCUMENTS', sublabel: 'PDF · scan · table', icon: 'file', x: 80, y: 60, tone: 'blue' },
          { id: 'chunk', label: 'STRUCTURE CHUNKER', sublabel: 'layout-aware', icon: 'scissors', x: 80, y: 190, w: 150, tone: 'amber' },
          { id: 'index', label: 'HYBRID INDEX', sublabel: 'BM25 + FAISS', icon: 'database', x: 280, y: 125, tone: 'accent' },
          { id: 'llm', label: 'SELF-HOSTED LLM', sublabel: 'grounded generation', icon: 'brain', x: 470, y: 60, w: 145, tone: 'accent' },
          { id: 'ans', label: 'CITED ANSWER', sublabel: 'source-linked', icon: 'message', x: 470, y: 190, tone: 'blue' }
        ],
        edges: [
          { from: 'docs', to: 'chunk', tone: 'blue' },
          { from: 'chunk', to: 'index', tone: 'amber' },
          { from: 'index', to: 'llm', tone: 'accent' },
          { from: 'llm', to: 'ans', tone: 'accent' }
        ]
      }
    }
  },
  {
    id: '16',
    num: '16',
    title: 'AI Translator System',
    category: 'NLP & LLM',
    status: 'IN DEVELOPMENT',
    description: 'Neural machine translation system specialized for Chinese↔Bangla translations.',
    tech: ['Transformers', 'HuggingFace', 'PyTorch'],
    metrics: [
      { label: 'Languages', value: 'ZH ↔ BN' }
    ],
    fullDescription: `Training a specialized Neural Machine Translation (NMT) model focused on high-accuracy translations between Chinese and Bangla. The model is fine-tuned on domain-specific corpora to handle technical and business terminology better than generic APIs.`,
    roi: [
      'Facilitated seamless cross-border communication',
      'Reduced reliance on expensive human translators',
      'Improved accuracy for domain-specific texts'
    ]
  },
  {
    id: '17',
    num: '17',
    title: 'AI Chalan Agent & OCR',
    category: 'Document AI',
    status: 'IN DEVELOPMENT',
    client: 'Agora',
    description: 'Automated processing of delivery challans using advanced OCR and information extraction.',
    tech: ['LayoutLM', 'OCR', 'NLP'],
    metrics: [
      { label: 'Processing', value: 'Automated' }
    ],
    fullDescription: `Building an intelligent document processing agent specifically for delivery challans (receipts). Utilizing LayoutLM and custom NLP pipelines to accurately extract line items, quantities, and vendor details from varied and unstructured document formats.`,
    roi: [
      'Eliminated manual data entry for inventory receiving',
      'Reduced processing errors to near zero',
      'Accelerated supply chain reconciliation'
    ]
  },
  {
    id: '18',
    num: '18',
    title: 'GNU Health Implementation',
    category: 'Automation',
    status: 'IN DEVELOPMENT',
    description: 'Implementation and AI integration for open-source health and hospital information system.',
    tech: ['Python', 'PostgreSQL', 'Healthcare IT'],
    metrics: [
      { label: 'Scale', value: 'Enterprise' }
    ],
    fullDescription: `Leading the implementation of the GNU Health Hospital Information System, customized for local requirements. The project includes integrating AI modules for predictive diagnostics, patient flow optimization, and automated record keeping.`,
    roi: [
      'Modernized hospital IT infrastructure',
      'Improved patient care through data-driven insights',
      'Streamlined administrative workflows'
    ]
  }
];
