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
    tech: ['YOLO v8/v11', 'PyTorch', 'OpenCV', 'TensorRT', 'ONNX', 'FastAPI', 'Docker', 'NVIDIA GPU'],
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
  },
  {
    id: '3',
    num: '03',
    title: 'AI OCR System',
    category: 'Document AI',
    status: 'COMPLETED',
    description: 'High-accuracy Optical Character Recognition system specialized for complex documents and regional languages.',
    tech: ['Tesseract', 'PyTorch', 'Custom CNN'],
  },
  {
    id: '4',
    num: '04',
    title: 'NID Detection & Identity Matching',
    category: 'Security',
    status: 'COMPLETED',
    description: 'Automated National ID card detection, data extraction, and facial matching for KYC processes.',
    tech: ['Computer Vision', 'OCR', 'FaceNet'],
  },
  {
    id: '5',
    num: '05',
    title: 'AI Automation Systems',
    category: 'Automation',
    status: 'COMPLETED',
    description: 'End-to-end AI-driven automation pipelines for manufacturing and operational workflows.',
    tech: ['Python', 'IoT', 'Edge AI'],
  },
  {
    id: '6',
    num: '06',
    title: 'AI Forecasting & Predictive Analytics',
    category: 'Analytics',
    status: 'COMPLETED',
    description: 'Time-series forecasting models for inventory, sales, and demand prediction.',
    tech: ['Prophet', 'XGBoost', 'Pandas'],
  },
  {
    id: '7',
    num: '07',
    title: 'AI Access Management System',
    category: 'Security',
    status: 'COMPLETED',
    description: 'Vision-based access control system using facial recognition and behavioral analysis.',
    tech: ['Face Recognition', 'Edge AI', 'FastAPI'],
  },
  {
    id: '8',
    num: '08',
    title: 'AI Security Anti-Theft System',
    category: 'Security',
    status: 'COMPLETED',
    description: 'Real-time anomaly detection for identifying suspicious behavior and potential theft incidents.',
    tech: ['Action Recognition', 'YOLO', 'DeepSORT'],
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
  },
  {
    id: '16',
    num: '16',
    title: 'AI Translator System',
    category: 'NLP & LLM',
    status: 'IN DEVELOPMENT',
    description: 'Neural machine translation system specialized for Chinese↔Bangla translations.',
    tech: ['Transformers', 'HuggingFace', 'PyTorch'],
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
  },
  {
    id: '18',
    num: '18',
    title: 'GNU Health Implementation',
    category: 'Automation',
    status: 'IN DEVELOPMENT',
    description: 'Implementation and AI integration for open-source health and hospital information system.',
    tech: ['Python', 'PostgreSQL', 'Healthcare IT'],
  }
];
