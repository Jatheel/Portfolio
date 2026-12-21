// @ts-check
/**
 * Single source of truth for every word on the site (CLAUDE.md §11).
 * Content-only file: it is allowed to exceed the 250-line convention so all facts stay in one place.
 * Unknown facts use TO_CONFIRM; the UI hides them and `npm run check:data` lists them.
 */
import { TO_CONFIRM } from './confirm.js';

/** @typedef {import('./types.js').Project} Project */

export const profile = {
  name: 'Mohamed Jatheel',
  initials: 'MJ',
  title: 'AI Undergraduate · Computer Vision · Machine Learning · Robotics',
  roles: [
    'object detectors',
    'forecasting models',
    'LLM assistants',
    'agent simulations',
    'robotics prototypes',
    'APIs with FastAPI',
  ],
  intro:
    "I'm a third-year AI undergraduate at the University of Moratuwa and a robotics tutor at Wisdom Campus. My work in AI spans computer vision, forecasting and language models.",
  about: [
    "I'm studying for a BSc (Hons) in Artificial Intelligence at the University of Moratuwa's Faculty of Information Technology. I like taking an idea all the way from research and architecture to a working app with an API and an interface.",
    "I've applied that approach to computer vision and forecasting, building tools that identify electronic components in photos and predict tourism demand in Sri Lanka. During my AI engineering internship, I used LangChain and LangGraph to build an assistant that cites its sources. I also teach Arduino robotics at Wisdom Campus, where I help beginners connect code with sensors and motors.",
  ],
  focusAreas: [
    'Computer vision & deep learning',
    'Applied machine learning',
    'Generative AI',
    'Retrieval-augmented generation (RAG)',
    'LangChain & LangGraph',
    'Multi-agent systems',
    'Robotics & embedded systems',
  ],
  // Options: "Mannar, Sri Lanka" / "Moratuwa, Sri Lanka" / "Sri Lanka"
  location: TO_CONFIRM,
  email: 'jatheelmhd11@gmail.com',
  phone: '076 057 3227',
  showPhone: false,
  linkedin: 'https://linkedin.com/in/jatheelmhd',
  huggingFace: 'https://huggingface.co/JatheelMHD',
  github: 'https://github.com/Jatheel',
  cvFile: '/cv/Mohamed_Jatheel_CV.pdf',
  // Image id in public/img/; until then a monogram avatar is drawn.
  photo: TO_CONFIRM,
  teachingSince: 2023,
};

export const nowBuilding = {
  projectId: 'circuitcoach-ai',
  title: 'CircuitCoach AI',
  status: /** @type {const} */ ('ongoing'),
  started: 'Nov 2026',
  line: "Point a phone camera at a box of parts and get each component's name and what it does.",
  dataset: { name: 'ElectroCom61', images: 2121, classes: 61, licence: 'CC BY 4.0' },
  /** @type {import('./types.js').Step[]} */
  steps: [
    { label: 'Dataset audit and leak-free re-split (ElectroCom61)', state: 'done' },
    { label: 'Train YOLO26n detector', state: 'done' },
    { label: 'Evaluate: per-class precision/recall, mAP, failure review', state: 'done' },
    { label: 'Publish model on Hugging Face', state: 'done' },
    { label: 'Web demo on Hugging Face Spaces', state: 'done' },
    { label: 'Phone-photo test set (real-world score)', state: 'todo' },
    { label: 'Android app with on-device detection', state: 'todo', optional: true },
  ],
  demoLive: true,
  demoUrl: 'https://huggingface.co/spaces/JatheelMHD/circuitcoach-demo',
  modelUrl: 'https://huggingface.co/JatheelMHD/circuitcoach-yolo26n',
  repoUrl: 'https://github.com/Jatheel/circuitcoach-ai',
};

/** @type {Project[]} */
export const projects = [
  {
    id: 'circuitcoach-ai',
    title: 'CircuitCoach AI',
    subtitle: 'Electronic component recognition and learning assistant',
    status: 'ongoing',
    category: 'cv',
    featured: true,
    period: 'Nov 2026 – present',
    summary:
      'A computer-vision assistant that detects electronic and robotics components in a photo and explains what each one does, built for students learning Arduino and robotics.',
    tech: [
      'Python',
      'PyTorch',
      'Ultralytics YOLO26n',
      'OpenCV',
      'ByteTrack',
      'OpenVINO',
      'Hugging Face',
      'ONNX Runtime Web',
      'Kaggle GPU',
    ],
    links: [
      { label: 'Try the demo', url: nowBuilding.demoUrl },
      { label: 'Model on Hugging Face', url: nowBuilding.modelUrl },
      { label: 'GitHub', url: nowBuilding.repoUrl },
    ],
    metrics: [
      { name: 'mAP@0.50', value: '95.78%', measuredOn: '230 held-out ElectroCom61 images' },
    ],
    caseStudy: {
      problem:
        "Beginners often have a box of parts they can't name. CircuitCoach answers the first question a learner asks — 'what is this part?' — and then explains it.",
      role: TO_CONFIRM,
      approach: [
        'Public ElectroCom61 dataset (2,121 images, 61 classes, CC BY 4.0)',
        'Label checks, duplicate and near-duplicate removal, then a 75/15/10 re-split by duplicate group so near-identical photos never cross the train/test line',
        'Fine-tune YOLO26n from pretrained weights on a Kaggle GPU',
        'Short, sourced knowledge cards per component in one JSON file shared by every demo',
        'Run the detector in the browser with ONNX Runtime Web on Hugging Face Spaces',
        'Track and count parts in video with OpenCV and ByteTrack',
      ],
      limitations: [
        'All training photos come from one lab, so accuracy on other desks will be lower',
        'Recognises components only — it does not check circuits, wiring or electrical safety',
      ],
      next: [
        'Phone-photo test set to measure the real-world gap',
        'More knowledge cards',
        'Parts checklist for fixed practicals',
      ],
      credit: 'Dataset: ElectroCom61, Sayeedi et al., Data in Brief 59 (2025) 111331, CC BY 4.0.',
    },
  },
  {
    id: 'lankatour-ai',
    title: 'LankaTour AI',
    subtitle: 'Sri Lankan tourism demand forecasting',
    status: 'completed',
    category: 'ml',
    featured: true,
    period: TO_CONFIRM,
    summary:
      'Explore monthly tourist arrivals and one-month-ahead forecasts for 20 major source markets.',
    tech: ['Streamlit', 'CatBoost', 'Python'],
    links: [
      { label: 'Try the dashboard', url: 'https://lankatour.streamlit.app/' },
      {
        label: 'Dataset on Hugging Face',
        url: 'https://huggingface.co/datasets/JatheelMHD/sri-lanka-tourist-arrivals-2018-2026',
      },
      {
        label: 'Dataset on GitHub',
        url: 'https://github.com/Jatheel/lankaTour/blob/main/data/processed/tourism_monthly.csv',
      },
      { label: 'Source on GitHub', url: 'https://github.com/Jatheel/lankaTour' },
    ],
    caseStudy: {
      problem: 'How does seasonal demand vary across source markets?',
      role: 'Individual academic project.',
      approach: [
        'Prepared 20,458 market-month observations from nine Sri Lanka Tourism Development Authority workbooks. All 107 monthly totals reconcile with the source reports.',
        'Compared nine forecasting approaches and combined CatBoost with a seasonal-growth baseline.',
      ],
      limitations: ['Forecasts assume the previous monthly arrival totals are available.'],
      next: [],
    },
  },
  {
    id: 'secure-file-sharing',
    title: 'Secure Cloud File Sharing with Tamper-Evident Audit Log',
    subtitle: 'Full-stack file sharing with access control and a hash-linked audit log',
    status: 'completed',
    category: 'fullstack',
    featured: true,
    period: TO_CONFIRM,
    summary:
      'A beta file-sharing prototype with role-based access, expiring share links, instant revocation and a SHA-256 hash-linked audit log that makes tampering detectable.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'bcrypt', 'SHA-256'],
    links: [
      { label: 'Try the beta', url: 'https://secure-cloud-file-sharing.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/Jatheel/secure-cloud-file-sharing' },
    ],
    // "Secure" in the title is the project's name; the repo link is its evidence.
    evidence: [{ claim: 'secure', url: 'https://github.com/Jatheel/secure-cloud-file-sharing' }],
    caseStudy: {
      problem:
        'Shared files need clear control over who can access them and a record nobody can quietly edit.',
      role: TO_CONFIRM,
      approach: [
        'Hash-linked audit records for every upload, share, download and revocation',
        'Token-based sharing with optional expiry and recipient-only downloads',
        "Client-side SHA-256 check so recipients can confirm a file wasn't altered",
        'JWT auth, bcrypt hashing, role-based access control and admin approval of new accounts',
      ],
      limitations: ['Centralised, hash-linked log — not a decentralised blockchain'],
      next: [TO_CONFIRM],
    },
  },
  {
    id: 'yaml-spec-assistant',
    title: 'AI YAML Specification Assistant',
    subtitle: 'LLM / RAG documentation agent',
    status: 'completed',
    category: 'genai',
    featured: true,
    period: '2026',
    summary:
      'An LLM assistant that answers questions about YAML-defined certification rules by combining exact rule lookup with semantic search, returning validated, source-tagged answers.',
    tech: [
      'Python',
      'LangGraph',
      'LangChain',
      'Groq',
      'sentence-transformers',
      'ChromaDB',
      'FastAPI',
      'Pydantic',
      'Docker',
      'pytest',
      'Ruff',
      'GitHub Actions',
    ],
    links: [
      { label: 'Source on GitHub', url: 'https://github.com/Jatheel/ai-yaml-spec-assistant' },
    ],
    caseStudy: {
      problem:
        'Finding the right alternative documents and conditions in long YAML rule sets is slow and error-prone.',
      role: 'Researched and built the YAML assistant for TilliT using LangGraph and LangChain.',
      approach: [
        'LangGraph tool-using agent with a bounded iteration loop',
        'Deterministic YAML lookup for exact rule keys plus embedding search (all-MiniLM-L6-v2 + ChromaDB) for vague questions',
        'SHA-256 content hash rebuilds the vector index only when YAML changes',
        'Pydantic-validated responses with retrieved-source metadata',
        'FastAPI REST and server-sent-event endpoints, a light browser UI, Docker and a CI workflow',
      ],
      architecture:
        'A question goes to the FastAPI service, which hands it to a LangGraph agent. The agent picks a tool — exact YAML lookup, semantic search or the badge list — and returns a structured answer to the browser, streamed over server-sent events.',
      architectureFlow: [
        'User question',
        'FastAPI',
        'LangGraph agent',
        'YAML lookup · semantic search · badge list',
        'Structured answer',
        'Browser / SSE',
      ],
      testing: 'Unit tests for confidence logic, text normalisation and lazy embedding loading.',
      limitations: [
        'Confidence is a heuristic, not a calibrated probability',
        'Session memory is in-process only',
        'Demo configuration: open CORS and no authentication',
        'No retrieval benchmark yet',
      ],
      next: [
        'Labelled evaluation set (recall@k, groundedness)',
        'API tests',
        'Make CI fail on test failures',
      ],
    },
  },
  {
    id: 'smartdesk',
    title: 'SmartDesk',
    subtitle: 'AI-assisted productivity and focus assistant for developers',
    status: 'completed',
    category: 'genai',
    featured: false,
    period: '2026',
    summary:
      'Collects developer activity signals, merges them into one timeline and turns focus and idle patterns into recommendations and reports.',
    // Any other technologies actually used are still to be confirmed.
    tech: ['Python', 'FastAPI', 'Electron', 'React', 'TypeScript'],
    links: [{ label: 'Source on GitHub', url: TO_CONFIRM }],
    open: { team: TO_CONFIRM, ide: TO_CONFIRM, localOnlyProcessing: TO_CONFIRM },
    caseStudy: {
      problem: 'Developers lose focus to context switching and long sessions without realising it.',
      role: 'Team project.',
      approach: [
        'Collectors for keyboard, mouse, active application, window switching and idle events',
        'A merging layer that finalises timestamps and combines all signals into one chronological activity stream',
        'An IDE extension',
        'A rule-based recommendation engine',
        'A report generator summarising sessions',
        'System design grounded in research on productivity and human–computer interaction',
      ],
      limitations: [
        'Recommendations are rule-based heuristics, not a validated measure of focus or fatigue',
      ],
      next: ['User controls for what is collected', 'Evaluation with real users'],
    },
  },
  {
    id: 'dengue-dashboard',
    title: 'Sri Lanka Dengue Outbreak Risk Dashboard',
    subtitle: 'District-level outbreak risk',
    status: 'completed',
    category: 'ml',
    featured: false,
    period: TO_CONFIRM,
    summary: 'Explore weekly cases and estimate next-week risk for 25 districts.',
    tech: ['Python', 'Streamlit', 'Random Forest', 'XGBoost', 'LightGBM', 'CatBoost'],
    links: [{ label: 'GitHub', url: 'https://github.com/Jatheel/DengueDashboard' }],
    caseStudy: {
      problem: 'Seasonal risk thresholds differ by district.',
      role: TO_CONFIRM,
      approach: [
        'Derived thresholds from training years and evaluated predictions on 2024 and 2025 observations.',
      ],
      limitations: ['Educational prototype for retrospective analysis.'],
      next: [],
    },
  },
  {
    id: 'libraflow',
    title: 'LibraFlow',
    subtitle: 'Multi-agent library simulation',
    status: 'completed',
    category: 'automation',
    featured: false,
    period: TO_CONFIRM,
    summary: 'Simulates borrowing, returns and staff allocation under competing requests.',
    tech: ['Python', 'Multi-agent systems'],
    links: [{ label: 'GitHub', url: 'https://github.com/Jatheel/LibraFlow' }],
    caseStudy: {
      problem: 'How can library staff coordinate scarce resources?',
      role: TO_CONFIRM,
      approach: ['Six agent roles negotiate loans and bid for assignments.'],
      limitations: ['Results depend on simulated demand and staffing.'],
      next: [],
    },
  },
  {
    id: 'sensormind',
    title: 'SensorMind',
    subtitle: 'Explainable robotic sensor selection',
    status: 'ongoing',
    category: 'hardware',
    featured: false,
    period: TO_CONFIRM,
    summary:
      'A rule-based system under development for selecting sensors for indoor mobile robots.',
    tech: ['CLIPS', 'Python'],
    links: [{ label: 'GitHub', url: 'https://github.com/Jatheel/SensorMind' }],
    caseStudy: {
      problem: 'Indoor robots need sensors suited to their operating conditions.',
      role: TO_CONFIRM,
      approach: ['Design uses explicit rules to explain sensor and fusion recommendations.'],
      limitations: ['Evaluation against engineers\u2019 recommendations is pending.'],
      next: [],
    },
  },
  {
    id: 'warehouse-bot',
    title: 'Automated Warehouse Management Bot',
    subtitle: 'Rule-based inventory automation in Python',
    status: 'completed',
    category: 'automation',
    period: TO_CONFIRM,
    summary:
      'A Python tool that keeps inventory and stock records up to date with rule-based automation and input validation that catches bad entries before they are saved.',
    tech: ['Python'],
    links: [{ label: 'Source on GitHub', url: TO_CONFIRM }],
    // Separate from the university warehouse robot unless the owner confirms otherwise.
    caseStudy: {
      problem: 'Manual stock records are slow and error-prone.',
      role: TO_CONFIRM,
      approach: [
        'Rule-based workflows for inventory tracking and stock updates',
        'Validation on every entry',
      ],
      limitations: ['Rule-based; no forecasting'],
      next: [TO_CONFIRM],
    },
  },
];

/** Planned ideas — rendered only when site.showUpNext is true. */
export const upNext = [
  { title: 'FraudSense AI', line: 'Transaction fraud detection with PR-AUC-focused evaluation' },
  { title: 'VisionInspect AI', line: 'PCB defect localisation' },
  { title: 'AutoNav Warehouse Rover', line: 'ROS 2 navigation in simulation' },
];

/** @type {import('./types.js').Role[]} newest first */
export const experience = [
  {
    group: 'Professional',
    title: 'AI Engineer Intern',
    org: 'DeepL Blockchain Technologies (Pvt) Ltd.',
    period: 'Feb to Apr 2026',
    type: 'Part-time',
    description:
      'Tested the TilliT chatbot and reported unexpected behaviour. Researched and developed a LangGraph assistant for structured YAML specifications and evaluated services for automated customer email.',
  },
  {
    group: 'Teaching',
    title: 'Robotics Tutor',
    org: 'Wisdom Campus',
    place: 'Beruwala',
    period: 'Oct 2026 – present',
    type: 'Part-time',
    description:
      'Teach Arduino-based robotics projects to beginners, from wiring sensors and motors to writing the code that drives them.',
  },
  {
    group: 'Teaching',
    title: 'IT Tutor',
    org: 'MDC Organization',
    period: '2025 – present',
    open: { startMonth: TO_CONFIRM, stillCurrent: TO_CONFIRM },
    description:
      'Teach foundational IT concepts and plan structured practical sessions, explaining technical topics in simple, step-by-step language.',
  },
  {
    group: 'Teaching',
    title: 'Mathematics & Physics Tutor',
    org: 'Self-employed',
    period: '2023 – 2024',
    description:
      'Ran one-to-one tutoring, prepared material for each student and adapted explanations to how they learned.',
  },
];

/** @type {import('./types.js').Role[]} */
export const leadership = [
  {
    title: 'Chairperson, Tech Bytes',
    org: 'Rotaract',
    place: TO_CONFIRM,
    period: TO_CONFIRM,
    open: { clubName: TO_CONFIRM, officialTitle: TO_CONFIRM },
    description:
      'Led a weekly technology session series: chose topics, coordinated speakers and ran each session.',
  },
  {
    title: "University of Moratuwa Mannar Students' Association",
    period: TO_CONFIRM,
    description: 'Organised events — planning, logistics and volunteer coordination.',
  },
];

/** @type {import('./types.js').SkillGroup[]} */
export const skills = [
  {
    name: 'Computer Vision & Deep Learning',
    skills: [
      'PyTorch',
      'Ultralytics YOLO26n',
      'OpenCV',
      'Object detection',
      'Object tracking',
      'ByteTrack',
      'Model fine-tuning',
      'ONNX Runtime Web',
      'OpenVINO',
    ].map(used),
  },
  {
    name: 'Machine Learning & Data Science',
    skills: [
      'Time-series forecasting',
      'Feature engineering',
      'Model evaluation',
      'Ensemble learning',
      'CatBoost',
      'XGBoost',
      'LightGBM',
      'Random Forest',
    ].map(used),
  },
  {
    name: 'Generative AI & Intelligent Systems',
    skills: [
      'LangGraph',
      'LangChain',
      'RAG',
      'Semantic search',
      'Embeddings',
      'Sentence Transformers',
      'ChromaDB',
      'Multi-agent systems',
      'Rule-based systems',
    ].map(used),
  },
  {
    name: 'Programming & Development',
    skills: [
      'Python',
      'JavaScript',
      'TypeScript',
      'Java',
      'C',
      'FastAPI',
      'Node.js',
      'Express',
      'React',
      'Streamlit',
      'REST APIs',
    ].map(used),
  },
  {
    name: 'Deployment, Data & Tools',
    skills: [
      used('Hugging Face Hub'),
      used('Hugging Face Spaces'),
      used('Kaggle'),
      used('MongoDB Atlas'),
      used('Git & GitHub'),
      used('pytest'),
      exposure('Docker'),
      exposure('Ruff'),
      exposure('GitHub Actions'),
    ],
  },
  {
    name: 'Robotics & Embedded Systems',
    skills: [
      'Arduino Uno',
      'ESP32',
      'RFID tracking',
      'Sensor integration',
      'Servo & DC motor control',
      'Serial communication',
      'Path optimisation',
      'Robotics prototyping',
    ].map(used),
  },
];

/** Arduino practicals. Items without a confirmed image are hidden from the gallery. */
/** @type {import('./types.js').LabItem[]} */
export const lab = [
  { slug: 'servo-control', title: 'Servo control', image: TO_CONFIRM },
  { slug: 'ultrasonic-distance', title: 'Ultrasonic distance meter', image: TO_CONFIRM },
  { slug: 'ir-line-follower', title: 'IR line follower', image: TO_CONFIRM },
  { slug: 'ldr-night-lamp', title: 'LDR night lamp', image: TO_CONFIRM },
  { slug: 'segment-lcd-display', title: '7-segment & LCD display', image: TO_CONFIRM },
  { slug: 'keypad-locker', title: 'Keypad password locker', image: TO_CONFIRM },
  { slug: 'railway-gate', title: 'Railway gate', image: TO_CONFIRM },
  { slug: 'processing-radar', title: 'Radar with Processing', image: TO_CONFIRM },
];

/** @type {import('./types.js').Education[]} */
export const education = [
  {
    title: 'BSc (Hons) in Artificial Intelligence',
    institution: 'Faculty of Information Technology, University of Moratuwa',
    detail: 'Third year',
    expectedGraduation: TO_CONFIRM,
  },
  {
    title: 'G.C.E. Advanced Level — Physical Science',
    detail: 'Combined Mathematics B, Chemistry B, Physics B',
    school: TO_CONFIRM,
    year: TO_CONFIRM,
  },
  { title: 'G.C.E. Ordinary Level', detail: '9 A passes' },
];

export const site = {
  // e.g. https://jatheel.vercel.app or a custom domain
  url: TO_CONFIRM,
  showUpNext: false,
  lang: 'en',
  description:
    'Mohamed Jatheel studies AI at the University of Moratuwa and teaches robotics at Wisdom Campus. His experience spans AI engineering, computer vision and forecasting.',
  footer: '© {year} Mohamed Jatheel · Built with Vite and Three.js',
};

/** @param {string} name @returns {import('./types.js').Skill} */
function used(name) {
  return { name, level: 'used' };
}

/** @param {string} name @returns {import('./types.js').Skill} */
function exposure(name) {
  return { name, level: 'exposure' };
}
