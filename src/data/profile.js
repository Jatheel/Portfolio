// @ts-check
/**
 * Single source of truth for every word on the site (CLAUDE.md §11).
 * Content-only file: it is allowed to exceed the 250-line convention so all facts stay in one place.
 * Unknown facts use TO_CONFIRM; the UI hides them and `npm run check:data` lists them.
 */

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
    "I'm a third-year AI undergraduate at the University of Moratuwa, a former AI engineering intern and a robotics tutor at Wisdom Campus. I build AI systems for computer vision, forecasting and language tasks.",
  about: [
    "I'm studying for a BSc (Hons) in Artificial Intelligence at the University of Moratuwa's Faculty of Information Technology. I like taking an idea all the way from research and architecture to a working app with an API and an interface.",
    "I've applied that approach to computer vision and forecasting, building tools that identify electronic components in photos and predict tourism demand in Sri Lanka. During my AI engineering internship, I used LangChain and LangGraph to build an assistant that cites its sources. At Wisdom Campus, I teach school students how to use Arduino to control motors with sensor readings.",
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
  location: 'Colombo, Sri Lanka',
  email: 'jatheelmhd11@gmail.com',
  phone: '076 057 3227',
  showPhone: false,
  linkedin: 'https://linkedin.com/in/jatheelmhd',
  huggingFace: 'https://huggingface.co/JatheelMHD',
  github: 'https://github.com/Jatheel',
  cvFile: '/cv/Mohamed_Jatheel_CV.pdf',
  // Image id in public/img/; until then a monogram avatar is drawn.
  photo: null,
  // Conservative count across 9 LankaTour forecasts (including baselines), 8 dengue classifiers and YOLO26n.
  modelsEvaluatedMinimum: 15,
};

export const nowBuilding = {
  projectId: 'circuitcoach-ai',
  title: 'CircuitCoach AI',
  status: /** @type {const} */ ('ongoing'),
  started: 'Nov 2026',
  line: "Upload a photo of your parts to see each component's name and learn what it does.",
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

/** @param {string} measuredOn @param {Record<string,string>} scores */
function evaluation(measuredOn, scores) {
  return Object.entries(scores).map(([name, value]) => ({ name, value, measuredOn }));
}

export const lankaTourRecords = 20458;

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
    evaluationNote: 'Test images come from the same lab as the training data.',
    metrics: evaluation('YOLO26n · 230 held-out ElectroCom61 test images', {
      'mAP@0.50': '95.78%',
      'mAP@0.50:0.95': '64.88%',
      Precision: '92.62%',
      Recall: '94.00%',
    }),
    caseStudy: {
      problem:
        "Beginners often have a box of parts they can't name. CircuitCoach answers the first question a learner asks — 'what is this part?' — and then explains it.",
      role: 'Solo project.',
      approach: [
        'Public ElectroCom61 dataset (2,121 images, 61 classes, CC BY 4.0)',
        'Label checks, duplicate and near-duplicate removal, then a 75/15/10 re-split by duplicate group so near-identical photos never cross the train/test line',
        'Fine-tune YOLO26n from pretrained weights on a Kaggle GPU',
        'Short, sourced knowledge cards per component in one JSON file shared by every demo',
        'Run the detector in the browser with ONNX Runtime Web on Hugging Face Spaces',
        'Track and count parts in video with OpenCV and ByteTrack',
      ],
      limitations: [
        'Performance on phone photos from other settings has yet to be measured.',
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
    summary:
      'I combined nine tourism workbooks into a monthly dataset to forecast arrivals from 20 major source markets one month ahead.',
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
    evaluationNote:
      'Retrospective one-month-ahead results. 2026 data was inspected during development.',
    metrics: evaluation('CatBoost + seasonal-growth ensemble', {
      'Validation WAPE': '17.98%',
      '2026 WAPE': '16.28%',
      'R²': '0.949',
      MAE: '1,297 arrivals',
    }),
    caseStudy: {
      problem: 'How does seasonal demand vary across source markets?',
      role: 'Individual academic project.',
      approach: [
        `Prepared ${lankaTourRecords.toLocaleString('en-US')} market-month observations from nine Sri Lanka Tourism Development Authority workbooks. All 107 monthly totals reconcile with the source reports.`,
        'Compared nine forecasting approaches and combined CatBoost with a seasonal-growth baseline.',
      ],
      limitations: ['Forecasts assume the previous monthly arrival totals are available.'],
      next: [],
    },
  },
  {
    id: 'smartdesk',
    title: 'SmartDesk',
    subtitle: 'Local-first productivity assistant',
    status: 'completed',
    category: 'fullstack',
    featured: true,
    summary:
      'SmartDesk combines OS, IDE, browser and Google Calendar activity into one timeline. A dashboard, recommendations and reports help developers see where their time went. Data stays on the device.',
    tech: ['Python', 'FastAPI', 'SQLite', 'Electron', 'React', 'TypeScript'],
    links: [],
    caseStudy: {
      problem:
        'Developers switch between editors, browsers and meetings throughout the day. Each app records only part of the story.',
      role: 'On a team of five, I built most of the Electron and React app and most of the backend that merges sessions.',
      approach: [
        'I built the VS Code and browser extensions to capture activity alongside OS events and Google Calendar entries.',
        'I built the 74-rule recommendation engine and the report generator.',
      ],
      architecture:
        'The FastAPI backend merges activity into a timeline stored locally in SQLite. The desktop app presents the timeline, recommendations and reports.',
      architectureFlow: [
        'OS, IDE, browser and calendar',
        'FastAPI session merging',
        'Local SQLite timeline',
        'Dashboard, recommendations and reports',
      ],
      challenge:
        'When the backend stopped running, SmartDesk credited the gap to the last open window. I added a heartbeat to cap session durations and repaired the affected historical records.',
      limitations: ['The recommendation rules have not been benchmarked.'],
      next: [],
    },
  },
  {
    id: 'yaml-spec-assistant',
    title: 'AI YAML Specification Assistant',
    subtitle: 'RAG assistant built during my AI engineering internship',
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
      next: ['Labelled evaluation set (recall@k, groundedness)', 'API tests'],
    },
  },
  {
    id: 'dengue-dashboard',
    title: 'Sri Lanka Dengue Outbreak Risk Dashboard',
    subtitle: 'District-level outbreak risk',
    status: 'completed',
    category: 'ml',
    featured: false,
    summary:
      'This educational prototype predicts low, medium or high dengue risk for the coming week in all 25 districts of Sri Lanka.',
    tech: ['Python', 'Streamlit', 'Random Forest', 'XGBoost', 'LightGBM', 'CatBoost'],
    links: [{ label: 'GitHub', url: 'https://github.com/Jatheel/DengueDashboard' }],
    evaluationNote: 'Trained on 2006–2023 data for an educational prototype.',
    metrics: evaluation('LightGBM · 2024–2025 test set', {
      Accuracy: '70.25%',
      'Macro F1': '0.654',
      'High-risk recall': '71.73%',
    }),
    caseStudy: {
      problem: 'Seasonal risk thresholds differ by district.',
      role: 'Solo project.',
      approach: [
        'I set risk thresholds from each district’s own history and compared eight classifiers trained on 2006–2023 data and tested on 2024–2025 data.',
      ],
      limitations: [
        'For education and retrospective analysis only. Do not use this dashboard for public health warnings.',
      ],
      next: [],
    },
  },
  {
    id: 'secure-file-sharing',
    title: 'Secure Cloud File Sharing with Tamper-Evident Audit Log',
    subtitle: 'Full-stack file sharing with access control and a hash-linked audit log',
    status: 'completed',
    category: 'fullstack',
    featured: false,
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
      role: 'Solo project.',
      approach: [
        'Hash-linked audit records for every upload, share, download and revocation',
        'Token-based sharing with optional expiry and recipient-only downloads',
        "Client-side SHA-256 check so recipients can confirm a file wasn't altered",
        'JWT auth, bcrypt hashing, role-based access control and admin approval of new accounts',
      ],
      limitations: ['Centralised, hash-linked log — not a decentralised blockchain'],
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
    summary: 'Simulates borrowing, returns and staff allocation under competing requests.',
    tech: ['Python', 'Multi-agent systems'],
    links: [{ label: 'GitHub', url: 'https://github.com/Jatheel/LibraFlow' }],
    caseStudy: {
      problem: 'How can library staff coordinate scarce resources?',
      role: 'Solo project.',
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
    summary:
      'SensorMind uses CLIPS rules to recommend sensors and sensor fusion setups for indoor mobile robots and explain each choice.',
    tech: ['CLIPS', 'Python'],
    links: [{ label: 'GitHub', url: 'https://github.com/Jatheel/SensorMind' }],
    caseStudy: {
      problem: 'Indoor robots need sensors suited to their operating conditions.',
      role: 'Solo project.',
      approach: ['Design uses explicit rules to explain sensor and fusion recommendations.'],
      limitations: ['Evaluation against engineers\u2019 recommendations is pending.'],
      next: [],
    },
  },
  {
    id: 'warehouse-bot',
    title: 'NavStack',
    subtitle: 'Rail-guided warehouse robot and 3D simulation',
    status: 'completed',
    category: 'hardware',
    featured: false,
    summary:
      'Our five-person university team built a rail-guided robot that lifts cartons onto shelves. A Python simulation tests routing and docking across 36 storage slots.',
    tech: [
      'Python',
      'MuJoCo',
      'A*',
      'PPO',
      'ESP32',
      'Arduino',
      'MQTT (Mosquitto)',
      'HTML',
      'CSS',
      'JavaScript',
      'IR sensors',
      'MPU6050',
    ],
    links: [
      {
        label: 'Watch video',
        url: 'https://drive.google.com/file/d/10ZCNjdmuD0XwNBWq6MrIfMGrBbGruxIU/view?usp=sharing',
      },
    ],
    metrics: evaluation('MuJoCo simulation with temporary rail blockages', {
      'Storage and return jobs completed': '100/100',
      'Route replans': '120',
      'Mean cycle time': '42.99 s',
    }),
    evaluationNote: 'Cycle time includes pickup, waiting, storage and return in simulated time.',
    caseStudy: {
      problem:
        'How can a robot move cartons to different shelf heights and still reach its destination when a rail is blocked?',
      role: 'For the first-year prototype, I built the dashboard and communications, helped build the robot and rack, and coordinated tasks.',
      approach: [
        'A carrier travels along horizontal rails. At the rack, a lifter climbs to the assigned shelf and extends its forks to place the carton.',
        'I wrote the ESP32 Wi-Fi code, configured the Mosquitto broker and implemented MQTT messaging for remote control and monitoring.',
        'I built the web dashboard, logged sensor data and implemented IR obstacle detection.',
        'The MuJoCo simulation models three lanes and 12 racks. A* reroutes the robot around blocked rails, and a pretrained PPO policy controls the final approach to the rack.',
      ],
      limitations: [
        'The benchmark measures simulated performance. Physical cycle times and completion rates remain unverified.',
        'The 1 kg payload is a design target. A measured lifting capacity is unavailable.',
      ],
      next: [],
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
      'Help school students complete microcontroller and IoT projects by teaching them to wire sensors and motors, write Arduino code and test their builds.',
  },
  {
    group: 'Teaching',
    title: 'IT Tutor',
    org: 'MDC Organization',
    description: 'Taught IT fundamentals through step-by-step practical exercises.',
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
    title: 'Chairperson, Weekly Tech Bytes on Medium',
    org: 'Rotaract Club of University of Moratuwa',
    description:
      "Ran Weekly Tech Bytes, an article series; reviewed writers' pieces with the team and published them.",
  },
  {
    title: "University of Moratuwa Mannar Students' Association",
    period: 'Mar 2024 – present',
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
      used('Docker'),
      used('Ruff'),
      used('GitHub Actions'),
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
  { slug: 'servo-control', title: 'Servo control' },
  { slug: 'ultrasonic-distance', title: 'Ultrasonic distance meter' },
  { slug: 'ir-line-follower', title: 'IR line follower' },
  { slug: 'ldr-night-lamp', title: 'LDR night lamp' },
  { slug: 'segment-lcd-display', title: '7-segment & LCD display' },
  { slug: 'keypad-locker', title: 'Keypad password locker' },
  { slug: 'railway-gate', title: 'Railway gate' },
  { slug: 'processing-radar', title: 'Radar with Processing' },
];

/** @type {import('./types.js').Education[]} */
export const education = [
  {
    title: 'BSc (Hons) in Artificial Intelligence',
    institution: 'Faculty of Information Technology, University of Moratuwa',
    detail: 'Third year',
  },
  {
    title: 'G.C.E. Advanced Level — Physical Science',
    detail: 'Combined Mathematics B, Chemistry B, Physics B',
    school: 'Mannar St. Xaviers Boys College',
  },
  { title: 'G.C.E. Ordinary Level', detail: '9 A passes' },
];

export const site = {
  // e.g. https://jatheel.vercel.app or a custom domain
  url: null,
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
