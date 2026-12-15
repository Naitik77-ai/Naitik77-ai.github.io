export const PROFILE = {
  name: "Naitik",
  handle: "Naitik77-ai",
  role: "BCA (AI & ML) Student · AI Systems & Web Builder",
  institution: "Manav Rachna International Institute of Research and Studies (MRIIRS)",
  program: "Bachelor of Computer Applications (Artificial Intelligence & Machine Learning)",
  email: "risabhnegi35@gmail.com",
  githubUrl: "https://github.com/Naitik77-ai",
  linkedinNote: "Add your LinkedIn profile URL in data/profile.js when ready",
  headline:
    "Building practical AI systems, security analyzers, and clean interactive web tools.",
  summary:
    "I am an undergraduate BCA (AI & ML) student at Manav Rachna International Institute of Research and Studies. My work focuses on turning machine learning, retrieval, multi-agent workflows, and static analysis concepts into working software with clean, readable interfaces.",
  linkedinBio: {
    headline:
      "BCA (AI & ML) Student at MRIIRS | Building Practical AI Workflows, RAG Systems & Interactive Web Tools",
    about:
      "I am currently pursuing a Bachelor of Computer Applications in Artificial Intelligence & Machine Learning (BCA AIML) at Manav Rachna International Institute of Research and Studies (MRIIRS).\n\nI enjoy learning by building end-to-end projects—from retrieval-augmented generation (DocuMind RAG) and time-series anomaly detection (PulseForecast ML) to multi-agent workflow orchestration (AgentFlow), static security scanning (CodeSentinel AI), and real-time scam defense UIs (Kavach3D AI). Recently, I also designed NOXERA, a structured multi-agent engineering workspace focused on clean architecture, automated quality checks, and WCAG accessibility.\n\nAlways open to connecting with fellow builders, mentors, and teams working on applied AI, developer tools, and modern web engineering."
  },
  skills: [
    { group: "Core Languages", items: ["Python", "JavaScript (ES2024+)", "HTML5 & CSS3"] },
    { group: "AI & ML Focus", items: ["RAG (BM25 / TF-IDF)", "Time-Series Forecasting", "Multi-Agent Workflows", "NLP / Resume Matching"] },
    { group: "Web & 3D", items: ["Three.js", "Responsive UI Design", "WCAG 2.2 Accessibility", "REST & CLI Tooling"] },
    { group: "Engineering Habits", items: ["Automated Testing", "Static Security Checks", "Git & GitHub Actions", "SOLID Architecture"] }
  ]
};

export const PROJECTS = [
  {
    id: "noxera",
    title: "NOXERA",
    category: "agentic",
    badge: "Flagship Ecosystem",
    year: "2026",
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
    badge: "3D Security UI",
    year: "2026",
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
    badge: "Multi-Agent Engine",
    year: "2026",
    stack: ["JavaScript", "DAG Scheduler", "Web UI", "Tests"],
    summary:
      "Multi-Agent DAG Workflow Scheduler, Retry Engine & Trace Monitor built for reliable step-by-step agent execution.",
    highlights: [
      "Directed Acyclic Graph (DAG) dependency scheduling for parallel & sequential tasks",
      "Automatic retry handling with execution trace monitoring",
      "Includes public web monitor and test coverage"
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
    stack: ["Python", "BM25 + TF-IDF", "Web UI", "CLI"],
    summary:
      "Zero-dependency Hybrid BM25 + TF-IDF Retrieval-Augmented Generation knowledge assistant with both a Web UI and CLI.",
    highlights: [
      "Combines BM25 lexical scoring with TF-IDF ranking without heavy external dependencies",
      "Dual interface: browser Web UI and terminal CLI",
      "Includes sample documents and unit tests"
    ],
    repoUrl: "https://github.com/Naitik77-ai/documind-rag",
    metrics: "Hybrid BM25 + TF-IDF"
  },
  {
    id: "pulseforecast-ml",
    title: "PulseForecast ML",
    category: "ai-ml",
    badge: "Forecasting",
    year: "2026",
    stack: ["Python", "Holt Trend", "MAD / Z-Score", "Web UI"],
    summary:
      "Time-Series Forecasting (Holt Trend) and MAD/Z-Score Anomaly Detection Engine with an interactive web interface.",
    highlights: [
      "Implements Holt linear trend forecasting for sequential metrics",
      "Detects outliers robustly using Median Absolute Deviation (MAD) and Z-Score",
      "Backed by Python tests and web visualization"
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
    stack: ["JavaScript", "AST / Complexity", "Web Dashboard", "Tests"],
    summary:
      "Static Security, Secret-Leak & Cyclomatic Complexity Analyzer with an interactive Web Dashboard.",
    highlights: [
      "Flags potential hardcoded secrets and high-complexity functions early",
      "Clean web dashboard for reviewing code health findings",
      "Tested JavaScript analyzer modules"
    ],
    repoUrl: "https://github.com/Naitik77-ai/codesentinel-ai",
    metrics: "Secrets + Complexity"
  },
  {
    id: "careerpilot-ats",
    title: "CareerPilot ATS",
    category: "ai-ml",
    badge: "NLP / Career Tool",
    year: "2026",
    stack: ["Python", "NLP Matching", "Web UI", "Tests"],
    summary:
      "ATS Resume Matcher, Skill-Gap Finder & Bullet Impact Auditor with a clean Web UI.",
    highlights: [
      "Compares resume bullets against job requirements to surface missing skills",
      "Audits bullet phrasing for measurable impact",
      "Includes example inputs, web interface, and automated tests"
    ],
    repoUrl: "https://github.com/Naitik77-ai/careerpilot-ats",
    metrics: "Skill-Gap + Audit"
  },
  {
    id: "foundations",
    title: "Foundational Web & Logic Projects",
    category: "foundations",
    badge: "Early Learning",
    year: "2025–2026",
    stack: ["HTML5", "Data Structures", "GitHub"],
    summary:
      "Early academic mini-projects—Online Shopping System (cart & billing data structures) and CafeSwadisht HTML Menu—marking the start of my engineering journey.",
    highlights: [
      "online-shopping-system: product selection, quantity tracking, and bill calculation",
      "CafeSwadisht-HTML-Menu: structured semantic HTML ordered and unordered lists"
    ],
    repoUrl: "https://github.com/Naitik77-ai?tab=repositories",
    metrics: "2 Academic Repos"
  }
];

export const NOXERA_PIPELINE = [
  {
    step: "01",
    role: "Design Engineer",
    summary: "Crafts editorial layouts, interactive states, and enforces WCAG 2.2 AA accessibility."
  },
  {
    step: "02",
    role: "Architecture Engineer",
    summary: "Defines SOLID module boundaries, tech ADRs, and zero-bloat system structure."
  },
  {
    step: "03",
    role: "Development Engineer",
    summary: "Builds clean, responsive frontend, 3D visuals, and backend logic with tests."
  },
  {
    step: "04",
    role: "Testing & Security",
    summary: "Runs automated tests, secret scans, and live browser audits before release."
  },
  {
    step: "05",
    role: "Deployment Engineer",
    summary: "Enforces fail-closed CI/CD gates so only verified builds ship cleanly."
  }
];
