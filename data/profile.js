export const PROFILE = {
  name: "Naitik",
  handle: "Naitik77-ai",
  role: "BCA (AI & ML) Student · AI Systems & Web Builder",
  institution: "Manav Rachna International Institute of Research and Studies (MRIIRS)",
  program: "Bachelor of Computer Applications (Artificial Intelligence & Machine Learning)",
  email: "risabhnegi35@gmail.com",
  githubUrl: "https://github.com/Naitik77-ai",
  headline:
    "I design & build practical AI systems, security analyzers, and interactive 3D web tools.",
  summary:
    "I am an undergraduate BCA (AI & ML) student at Manav Rachna International Institute of Research and Studies (MRIIRS). I enjoy turning machine learning, retrieval, multi-agent workflows, and static analysis concepts into clean, testable software.",
  quickFacts: [
    { label: "University", value: "MRIIRS" },
    { label: "Program", value: "BCA (AI & ML)" },
    { label: "GitHub", value: "8 Public Repos" },
    { label: "Availability", value: "Open to Internships" }
  ],
  linkedinBio: {
    headline:
      "BCA (AI & ML) Student at MRIIRS | Building Practical AI Workflows, RAG Systems & Interactive Web Tools",
    about:
      "I am currently pursuing a Bachelor of Computer Applications in Artificial Intelligence & Machine Learning (BCA AIML) at Manav Rachna International Institute of Research and Studies (MRIIRS).\n\nI enjoy learning by building end-to-end projects—from retrieval-augmented generation (DocuMind RAG) and time-series anomaly detection (PulseForecast ML) to multi-agent workflow orchestration (AgentFlow), static security scanning (CodeSentinel AI), and real-time scam defense UIs (Kavach3D AI). Recently, I also built NOXERA, a structured multi-agent engineering workspace focused on clean architecture, automated quality checks, and WCAG accessibility.\n\nAlways open to connecting with fellow builders, mentors, and teams working on applied AI, developer tools, and modern web engineering."
  },
  skills: [
    { group: "Core Languages", items: ["Python", "JavaScript (ES2024+)", "HTML5 & CSS3"] },
    { group: "AI & ML Focus", items: ["RAG (BM25 / TF-IDF)", "Holt Trend Forecasting", "Multi-Agent DAGs", "NLP Resume Matching"] },
    { group: "Web & Motion", items: ["Three.js 3D", "Interactive Canvas UI", "WCAG 2.2 Accessibility", "REST & CLI Tooling"] },
    { group: "Engineering", items: ["Automated Unit Tests", "Static Security Scans", "GitHub Actions CI", "SOLID Architecture"] }
  ]
};

export const PROJECTS = [
  {
    id: "noxera",
    title: "NOXERA",
    category: "agentic",
    badge: "Flagship System",
    year: "2026",
    pos: { x: 80, y: 60 },
    stack: ["Python", "Node.js", "GitHub Actions", "Multi-Agent SDLC"],
    summary:
      "AI-powered engineering workspace organizing 5 specialized SDLC agents with fail-closed automated QA, OWASP security scans, and WCAG 2.2 checks.",
    highlights: [
      "Separates Design, Architecture, Development, Testing/Security, and Deployment gates",
      "Zero-dependency Python & Node.js verification runner blocking bad releases",
      "Built-in architecture decision records (ADRs) and persistent project memory"
    ],
    repoUrl: "https://github.com/Naitik77-ai",
    metrics: "5 Agents · 9 QA Gates"
  },
  {
    id: "kavach3d-ai",
    title: "Kavach3D AI",
    category: "security",
    badge: "3D Security Studio",
    year: "2026",
    pos: { x: 430, y: 30 },
    stack: ["HTML", "Three.js / 3D", "Python", "Tests"],
    summary:
      "Real-time Indian Digital Arrest, Fake UPI, KYC Phishing & Scam Defense Studio featuring a 60fps 3D Threat Radar.",
    highlights: [
      "Interactive 3D threat radar visualization for scam pattern analysis",
      "Targets real-world Indian fraud vectors (digital arrest, UPI, KYC phishing)",
      "Structured Python backend and automated test suite"
    ],
    repoUrl: "https://github.com/Naitik77-ai/kavach3d-ai",
    metrics: "60fps 3D Radar"
  },
  {
    id: "agentflow-orchestrator",
    title: "AgentFlow Orchestrator",
    category: "agentic",
    badge: "DAG Engine",
    year: "2026",
    pos: { x: 780, y: 75 },
    stack: ["JavaScript", "DAG Scheduler", "Three.js", "Tests"],
    summary:
      "Multi-Agent DAG Workflow Scheduler, Retry Engine & Trace Monitor built for reliable parallel wave execution.",
    highlights: [
      "Directed Acyclic Graph (DAG) dependency scheduling for parallel & sequential tasks",
      "Automatic retry handling with execution trace monitoring",
      "Upgraded Claude-editorial 3D topology dashboard and passing tests"
    ],
    repoUrl: "https://github.com/Naitik77-ai/agentflow-orchestrator",
    metrics: "DAG · Retry · Traces"
  },
  {
    id: "documind-rag",
    title: "DocuMind RAG",
    category: "ai-ml",
    badge: "Retrieval Engine",
    year: "2026",
    pos: { x: 1120, y: 40 },
    stack: ["Python", "BM25 + TF-IDF", "Web UI", "CLI"],
    summary:
      "Zero-dependency Hybrid BM25 + TF-IDF Retrieval-Augmented Generation knowledge assistant with live ingestion and citations.",
    highlights: [
      "Combines BM25 lexical scoring with TF-IDF ranking without heavy external dependencies",
      "Dual interface: browser Web UI with 3D vector field and terminal CLI",
      "Includes sample documents and unit tests"
    ],
    repoUrl: "https://github.com/Naitik77-ai/documind-rag",
    metrics: "Hybrid BM25 + TF-IDF"
  },
  {
    id: "pulseforecast-ml",
    title: "PulseForecast ML",
    category: "ai-ml",
    badge: "Time-Series ML",
    year: "2026",
    pos: { x: 240, y: 315 },
    stack: ["Python", "Holt Trend", "MAD / Z-Score", "SVG + 3D"],
    summary:
      "Time-Series Forecasting (Holt Trend) and MAD/Z-Score Anomaly Detection Engine with 95% confidence ribbons.",
    highlights: [
      "Implements Holt linear trend forecasting for sequential metrics",
      "Detects outliers robustly using Median Absolute Deviation (MAD) and Z-Score",
      "Backed by Python tests and interactive SVG + 3D wave visualization"
    ],
    repoUrl: "https://github.com/Naitik77-ai/pulseforecast-ml",
    metrics: "Holt + MAD/Z-Score"
  },
  {
    id: "codesentinel-ai",
    title: "CodeSentinel AI",
    category: "security",
    badge: "Static Analysis",
    year: "2026",
    pos: { x: 600, y: 295 },
    stack: ["JavaScript", "SAST Rules", "Complexity", "Tests"],
    summary:
      "Static Security, Secret-Leak & Cyclomatic Complexity Analyzer with an interactive 3D Web Dashboard.",
    highlights: [
      "Flags hardcoded secrets, injection sinks, and high-complexity functions early",
      "Interactive dashboard with vulnerable and clean code presets",
      "Tested JavaScript analyzer modules"
    ],
    repoUrl: "https://github.com/Naitik77-ai/codesentinel-ai",
    metrics: "Secrets + Complexity"
  },
  {
    id: "careerpilot-ats",
    title: "CareerPilot ATS",
    category: "ai-ml",
    badge: "NLP Career Tool",
    year: "2026",
    pos: { x: 960, y: 325 },
    stack: ["Python", "NLP Matching", "Three.js", "Tests"],
    summary:
      "ATS Resume Matcher, Skill-Gap Finder & Bullet Impact Auditor comparing resumes against target job descriptions.",
    highlights: [
      "Compares resume bullets against job requirements to surface missing skills",
      "Audits bullet phrasing for measurable impact",
      "Includes example inputs, web interface, and automated tests"
    ],
    repoUrl: "https://github.com/Naitik77-ai/careerpilot-ats",
    metrics: "Skill-Gap + Audit"
  },
  {
    id: "online-shopping-system",
    title: "Online Shopping System",
    category: "foundations",
    badge: "3D Commerce",
    year: "2026",
    pos: { x: 1300, y: 280 },
    stack: ["JavaScript", "Three.js", "GST Billing", "node:test"],
    summary:
      "Interactive 3D storefront and array-backed billing engine with category filters, tier discounts, and GST calculation.",
    highlights: [
      "Modular cart state and GST/discount billing engine with automated tests",
      "Accessible quantity steppers and live receipt preview"
    ],
    repoUrl: "https://github.com/Naitik77-ai/online-shopping-system",
    metrics: "Cart + GST Engine"
  },
  {
    id: "cafe-swadisht",
    title: "Cafe Swadisht Menu",
    category: "foundations",
    badge: "Editorial Menu",
    year: "2025–2026",
    pos: { x: 430, y: 540 },
    stack: ["HTML5", "Three.js", "Order Tray"],
    summary:
      "Semantic HTML Indian café menu upgraded with Three.js 3D motion, category tabs, and a live INR order tray.",
    highlights: [
      "Preserves semantic ordered and unordered list architecture",
      "Adds instant category filtering and live bill total"
    ],
    repoUrl: "https://github.com/Naitik77-ai/CafeSwadisht-HTML-Menu",
    metrics: "Interactive Menu"
  }
];

export const NOXERA_PIPELINE = [
  {
    step: "01",
    role: "Design Engineer",
    summary: "Plans spatial interactions, visual hierarchy, and WCAG 2.2 AA accessibility."
  },
  {
    step: "02",
    role: "Architecture Engineer",
    summary: "Defines SOLID module boundaries, ADRs, and zero-bloat system structure."
  },
  {
    step: "03",
    role: "Development Engineer",
    summary: "Builds clean, responsive UI, smooth 3D visuals, and modular logic with tests."
  },
  {
    step: "04",
    role: "Testing & Security",
    summary: "Runs automated tests, secret scans, and markup accessibility checks."
  },
  {
    step: "05",
    role: "Deployment Engineer",
    summary: "Enforces fail-closed CI/CD gates before shipping to GitHub Pages."
  }
];
