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
    ]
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
    ]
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
    ]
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
