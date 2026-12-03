// All personal data for Sai Vidith's portfolio.
// Source of truth: the current resume (Dec 2026) and the project repositories.
// Keep claims here in line with the resume and with what the code actually does.

export const LAST_UPDATED = "December 2026";

export const PERSONAL_INFO = {
  name: "Gouribhatla Sai Vidith",
  shortName: "Sai Vidith",
  handle: "saividith",
  title: "AI & Backend Engineer",
  roles: [
    "AI Engineer",
    "Backend Engineer",
    "Infra Builder",
    "Full-Stack Developer",
  ],
  bio: "Final-year CSE (Data Science) student who builds and runs software end to end. I operate a distributed GPU compute platform for campus users, built a RAG knowledge assistant and a containerised multi-agent platform, and shipped a GenAI data pipeline at INCOIS. Google Cloud Certified Associate Cloud Engineer.",
  shortBio:
    "I build AI products and the backend and infrastructure they run on: GPU clusters, RAG systems, agent platforms and data pipelines.",
  status: "Open to SDE and AI engineering roles · graduating 2027",
  location: "Hyderabad, India",
  timezone: "Asia/Kolkata",
  institution: "VNR Vignana Jyothi Institute of Engineering and Technology",
  email: "saividith396@gmail.com",
  domain: "saividith.tech",
  github: {
    primary: "https://github.com/sai-vidith",
    secondary: "https://github.com/saividith",
  },
  linkedin: "https://linkedin.com/in/sai-vidith-b12b0b291",
  leetcode: "https://leetcode.com/u/saividith",
  resumeUrl: "/SaiVidith_Resume.pdf",
  availableForWork: true,
};

// Headline numbers shown in the hero / bento grid. Every one is on the resume.
export const STATS = [
  { value: 8, suffix: "", prefix: "6–", label: "GPU nodes I run in production" },
  { value: 17, suffix: " yrs", prefix: "", label: "of reports turned into dictionaries at INCOIS" },
  { value: 300, suffix: "+", prefix: "", label: "LeetCode problems solved" },
  { value: 8.87, suffix: "", prefix: "", label: "CGPA, B.Tech CSE (DS)", decimals: 2 },
];

export const NOW = [
  { label: "Running", value: "VJ GPU Cluster for campus ML jobs" },
  { label: "Building", value: "AgarSaaS, my B.Tech major project (drone + ML)" },
  { label: "Exploring", value: "Agent tooling with MCP and LLM evaluation" },
];

// ─────────────────────────────────────────────
// Projects — featured case studies
// ─────────────────────────────────────────────
export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  period: string;
  stack: string[];
  category: string;
  link: string;
  linkLabel: string;
  secondaryLink?: { href: string; label: string };
  highlights: string[];
  metrics: { value: string; label: string }[];
  architecture: {
    components: string[];
    flow: string;
    decisions: { choice: string; reason: string }[];
    tradeoffs: string;
  };
  featured: boolean;
  accent: "lime" | "violet" | "cyan" | "amber";
};

export const PROJECTS: Project[] = [
  {
    id: "gpu-cluster",
    title: "VJ GPU Cluster",
    tagline: "A distributed compute platform that schedules students' ML jobs onto GPUs",
    description:
      "I architected and operate a Ray cluster across 6–8 physical Linux nodes, live at cluster.vjstartup.com. Jobs are placed on GPU workers by hardware tier (bronze, silver, gold). I own the full stack: a Next.js submission UI, a FastAPI REST backend, PostgreSQL for jobs, users and audit logs, and Redis with WebSockets for live log streaming. It supports multi-GPU PyTorch DDP training and is monitored with Prometheus and Grafana.",
    period: "Aug 2026 – Present",
    stack: ["Ray", "FastAPI", "Next.js", "PostgreSQL", "Redis", "WebSockets", "Prometheus", "Grafana", "NFS"],
    category: "Infrastructure",
    link: "https://cluster.vjstartup.com",
    linkLabel: "Visit live cluster",
    highlights: [
      "6–8 physical nodes, designed to scale to 40",
      "Tier-aware GPU scheduling (bronze / silver / gold)",
      "Live log streaming over Redis + WebSockets",
      "Multi-GPU PyTorch DDP training",
    ],
    metrics: [
      { value: "6–8", label: "nodes live" },
      { value: "40", label: "node design target" },
      { value: "DDP", label: "multi-GPU training" },
    ],
    architecture: {
      components: ["Next.js UI", "FastAPI", "PostgreSQL", "Ray head", "GPU workers", "Redis + WS", "Prometheus / Grafana"],
      flow: "Submit job → FastAPI → PostgreSQL → Ray scheduler → GPU worker by tier → Logs over Redis/WebSockets → UI",
      decisions: [
        { choice: "Ray for scheduling", reason: "Python-native placement for ML jobs across heterogeneous GPUs, without the overhead of running a full orchestrator on lab machines." },
        { choice: "NFS shared storage", reason: "Datasets and outputs are visible on every node with a plain POSIX filesystem, so jobs run unchanged wherever they land." },
        { choice: "Hardware tiers as Ray labels", reason: "Users request a tier instead of a machine, so nodes can be added or swapped without changing jobs." },
      ],
      tradeoffs: "NFS is simple to run but becomes a bottleneck past a few dozen nodes; the 40-node design plans for that.",
    },
    featured: true,
    accent: "lime",
  },
  {
    id: "axon",
    title: "Axon",
    tagline: "A “second brain”: ask questions, get answers grounded in your own notes",
    description:
      "Users save notes and links; each one is embedded into ChromaDB. Questions are answered by an LLM grounded in the user's most relevant notes, with the source titles returned. Firebase tokens are verified in the Next.js API route (with Zod validation) and again in FastAPI, every vector search is filtered by user ID, and low-similarity matches are dropped before prompting. Groq and Gemini sit behind one provider interface.",
    period: "2026",
    stack: ["Next.js", "TypeScript", "FastAPI", "ChromaDB", "Firebase", "Groq", "Gemini"],
    category: "AI / RAG",
    link: "https://github.com/sai-vidith/Smart_Brain",
    linkLabel: "View source",
    highlights: [
      "Per-user isolation on every vector search",
      "Token checks in Next.js and again in FastAPI",
      "Groq + Gemini behind one provider interface",
      "Rate-limited public API on Vercel + Render",
    ],
    metrics: [
      { value: "2×", label: "auth checks per request" },
      { value: "2", label: "LLM providers" },
      { value: "Live", label: "Vercel + Render" },
    ],
    architecture: {
      components: ["Next.js", "API route + Zod", "FastAPI", "Embeddings", "ChromaDB", "Groq / Gemini", "Firestore"],
      flow: "Save note → Embed → ChromaDB (per user) → Ask → Filtered vector search → Drop weak matches → LLM → Answer + sources",
      decisions: [
        { choice: "Verify auth twice", reason: "The Next.js route and the FastAPI service each check the Firebase token, so the API is safe even if called directly." },
        { choice: "Similarity cut-off before prompting", reason: "Weak matches are dropped so the model says it doesn't know instead of answering from unrelated notes." },
      ],
      tradeoffs: "A self-hosted vector store has no per-query cost but needs rebuilding on restart; fine at this scale.",
    },
    featured: true,
    accent: "violet",
  },
  {
    id: "ai-business-toolkit",
    title: "AI Business Toolkit",
    tagline: "A multi-agent platform: one gateway, five containerised AI agents",
    description:
      "An MCP-inspired agent registry: a Node.js/Express gateway routes business tasks by capability to five containerised AI agents (website, marketing, image, analytics, voice) that call LLM APIs and return validated JSON. Long-running tasks run asynchronously on Redis queues with heartbeats and result tracking, results persist in MongoDB, and status is pushed to clients over WebSockets.",
    period: "2025 – 2026",
    stack: ["Node.js", "Express", "Docker", "Redis", "MongoDB", "Nginx", "JWT", "WebSockets"],
    category: "AI / Agents",
    link: "https://github.com/sai-vidith/AI-tool-kit",
    linkLabel: "View source",
    highlights: [
      "Capability-based routing across 5 agents",
      "Async tasks with Redis queues + heartbeats",
      "JWT + bcrypt auth, non-root containers",
      "Nginx reverse proxy with rate limiting",
    ],
    metrics: [
      { value: "5", label: "AI agents" },
      { value: "Async", label: "Redis task queue" },
      { value: "JSON", label: "validated outputs" },
    ],
    architecture: {
      components: ["Client", "Nginx", "Express gateway", "Agent registry", "Redis queue", "5 agent containers", "MongoDB"],
      flow: "Request → Nginx (rate limit) → Gateway (JWT) → Registry picks agent → Redis queue → Agent → Validated JSON → MongoDB → WebSocket update",
      decisions: [
        { choice: "Queue instead of direct calls", reason: "A slow agent can't block the gateway, and heartbeats show when a task stalls." },
        { choice: "One container per agent, non-root", reason: "Each agent is isolated with its own health check and limits." },
      ],
      tradeoffs: "The queue adds a hop and some latency, in exchange for isolation and retries.",
    },
    featured: true,
    accent: "cyan",
  },
  {
    id: "nl-to-sql",
    title: "NL-to-SQL BI Agent",
    tagline: "Ask a business question in English, get the SQL, the table and a chart",
    description:
      "An agent that answers operational questions in plain English with a generated SQL query, the result table, a short explanation and a chart, served through a React app, a Telegram bot and a REST API. It is built to be safe on live data: business rules and schema are grounded in the prompt, every query is checked with a SQLGlot syntax tree, and it runs as a read-only database user with a 10-second timeout and row limits.",
    period: "2026",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "SQLGlot", "Gemini", "React", "Docker"],
    category: "AI / Data",
    link: "https://github.com/sai-vidith/NL-to-SQL",
    linkLabel: "View source",
    highlights: [
      "SQLGlot syntax-tree check on every query",
      "Read-only DB user, 10 s timeout, row limits",
      "JWT roles: Admin / Analyst / Viewer + audit log",
      "Web app, Telegram bot and REST API",
    ],
    metrics: [
      { value: "3", label: "interfaces" },
      { value: "10 s", label: "query timeout" },
      { value: "RBAC", label: "3 roles" },
    ],
    architecture: {
      components: ["React / Telegram", "FastAPI", "Gemini", "SQLGlot guard", "Read-only PostgreSQL", "Chart builder"],
      flow: "Question → Prompt with schema + rules → Gemini writes SQL → SQLGlot check → Read-only run → Table + chart + explanation",
      decisions: [
        { choice: "Parse every query", reason: "A syntax-tree check rejects anything that isn't a single safe SELECT before it reaches the database." },
        { choice: "Read-only user + timeout", reason: "Even a bad query can't change data or hold the database." },
      ],
      tradeoffs: "Grounding the schema in the prompt is simple and reliable for one database; it would need retrieval for many.",
    },
    featured: true,
    accent: "amber",
  },
];

// ─────────────────────────────────────────────
// More work — compact cards
// ─────────────────────────────────────────────
export const MORE_PROJECTS = [
  {
    id: "agarsaas",
    title: "AgarSaaS",
    tagline: "B.Tech major project: an AI drone framework for agarwood plantations. I built the drone simulator, simulated sensors and the LightGBM model.",
    stack: ["Python", "YOLOv8", "LightGBM", "FastAPI", "Streamlit"],
    link: null as string | null,
    linkLabel: "In progress",
  },
  {
    id: "disruption-copilot",
    title: "Disruption Copilot",
    tagline: "Travel-disruption recovery assistant for Accurate Hackathon 2026 (team AI Avengers). I presented it and deployed it on Render + Neon.",
    stack: ["React", "TypeScript", "FastAPI", "Postgres", "Groq", "Gemini"],
    link: "https://github.com/sai-vidith/Accurate-Hackathon",
    linkLabel: "View source",
  },
  {
    id: "incois-pipeline",
    title: "INCOIS Dictionary Pipeline",
    tagline: "Turns 17 years of scientific annual reports into English–Hindi dictionaries with OCR, spaCy and an LLM router.",
    stack: ["Python", "PyMuPDF", "Gemini Vision", "spaCy"],
    link: "https://github.com/sai-vidith/incois",
    linkLabel: "View source",
  },
  {
    id: "ambulance-detection",
    title: "Emergency Vehicle Detection",
    tagline: "Custom-trained YOLOv8 model that spots ambulances in live video so traffic logic can react.",
    stack: ["YOLOv8", "PyTorch", "OpenCV"],
    link: "https://github.com/sai-vidith/Ambulance-Detection-using-YOLOv8",
    linkLabel: "View source",
  },
  {
    id: "blog-app",
    title: "Blog App",
    tagline: "Full-stack MERN blog with auth, posts and user management.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    link: "https://github.com/sai-vidith/Blog-App",
    linkLabel: "View source",
  },
  {
    id: "vj-dataquesters-website",
    title: "VJ DataQuesters Website",
    tagline: "The club's production site with events and registrations; I ship features to it as Technical Head.",
    stack: ["React", "Vite", "Tailwind"],
    link: "https://github.com/vjdataquesters/Website",
    linkLabel: "View source",
  },
];

// ─────────────────────────────────────────────
// Research
// ─────────────────────────────────────────────
export const RESEARCH = [
  {
    id: "greenwashing",
    title: "ESG Greenwashing Detection",
    venue: "Submitted to IEEE TEMSMET 2025",
    description:
      "A gradient-boosting pipeline that flags ESG greenwashing signals, with SHAP explanations and a Streamlit app to explore predictions.",
    stack: ["Python", "scikit-learn", "SHAP", "Streamlit"],
    metrics: ["480 companies", "121 features", "F1 = 0.968"],
    link: null as string | null,
  },
];

// ─────────────────────────────────────────────
// Skills
// ─────────────────────────────────────────────
export const SKILLS = [
  {
    category: "Languages",
    icon: "code",
    items: ["Python", "Java", "C++", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Backend & Web",
    icon: "server",
    items: ["FastAPI", "Node.js", "Express", "React", "Next.js", "REST", "WebSockets", "JWT"],
  },
  {
    category: "AI & Data",
    icon: "brain",
    items: ["RAG", "LangChain", "HuggingFace", "scikit-learn", "PyTorch", "YOLOv8", "spaCy"],
  },
  {
    category: "Databases",
    icon: "database",
    items: ["PostgreSQL", "Redis", "MongoDB", "ChromaDB", "Firestore"],
  },
  {
    category: "Cloud & DevOps",
    icon: "cloud",
    items: ["Google Cloud", "Docker", "Nginx", "Linux", "Ray", "Prometheus", "Grafana", "Vercel", "Render"],
  },
  {
    category: "Core CS",
    icon: "cpu",
    items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

// Flat list for the scrolling marquee
export const TECH_MARQUEE = [
  "Python", "FastAPI", "Ray", "Next.js", "TypeScript", "PostgreSQL", "Redis", "Docker",
  "ChromaDB", "LangChain", "Gemini", "Groq", "Google Cloud", "Prometheus", "Grafana",
  "Node.js", "React", "PyTorch", "MongoDB", "Nginx",
];

// ─────────────────────────────────────────────
// Work experience — reverse chronological
// ─────────────────────────────────────────────
export const WORK_EXPERIENCE = [
  {
    title: "AI/ML Project Intern",
    organization: "INCOIS, Govt. of India",
    location: "Hyderabad, India",
    period: "Mar 2026 – May 2026",
    description:
      "Built a Python pipeline that turns 17 years (2008–2025) of unstructured annual reports from Ministry of Earth Sciences institutes into English–Hindi scientific dictionaries.",
    highlights: [
      "PyMuPDF extraction with Gemini Vision OCR for scanned pages",
      "spaCy term candidates + rule-based quality filters",
      "Multi-provider LLM router with fallbacks for classification and definitions",
      "Filtered and cached before every LLM call to control cost",
      "Validated samples with domain scientists and documented the handover",
    ],
  },
  {
    title: "Full-Stack Intern",
    organization: "Trovofi Pvt Ltd",
    location: "Remote",
    period: "Oct 2025 – Dec 2025",
    description:
      "Built and shipped the frontend and backend for trovofi.in over a three-month internship.",
    highlights: ["Frontend + backend of trovofi.in", "Automated email workflows", "Firebase for data storage"],
  },
];

// ─────────────────────────────────────────────
// Leadership & achievements
// ─────────────────────────────────────────────
export const LEADERSHIP = [
  {
    title: "Technical Head",
    organization: "VJ DataQuesters",
    period: "2024 – Present",
    description:
      "Lead technical work and ship features to the club's production website. Event Coordinator for the ML Challenge at Technovista 2k25 (9+ events, 600+ participants).",
  },
  {
    title: "Winner",
    organization: "Technovista Hackathon",
    period: "",
    description: "Built and pitched a working AI system against the clock with my team.",
  },
  {
    title: "Rank 47 / Top 100",
    organization: "College coding contest",
    period: "",
    description: "Plus 300+ LeetCode problems across arrays, graphs and dynamic programming.",
  },
];

export const ACHIEVEMENTS = [
  { title: "Winner", event: "Technovista Hackathon", detail: "Won the hackathon with my team" },
  { title: "0.978", event: "Amazon ML Challenge 2026", detail: "Leaderboard score on business entity resolution" },
  { title: "Round 2", event: "HackWithInfy", detail: "Cleared Round 2 of Infosys' coding contest" },
  { title: "Round 2", event: "ISRO Bharatiya Antariksh Hackathon 2026", detail: "Cleared Round 2 with a satellite cloud-removal problem" },
  { title: "Round 2", event: "Adobe University Hackathon 2026", detail: "Reached Round 2" },
  { title: "Rank 47", event: "College coding contest", detail: "Top 100, plus 300+ LeetCode problems" },
];

export const HACKATHONS = [
  "Technovista (Winner)", "Amazon ML Challenge 2026", "Accurate Hackathon 2026", "ISRO BAH 2026",
  "Adobe University Hackathon 2026", "HackWithInfy", "Eureka! 2026 (E-Cell IIT Bombay)",
  "Google Cloud Rapid Agent Hackathon", "Odoo Hackathon '26", "Flipkart GRiD 8.0", "Code with Kiro",
  "India AI Impact Buildathon", "VNR Design-A-Thon 2025", "VJ Hackathon 2024", "PromptWars",
];

// ─────────────────────────────────────────────
// Education
// ─────────────────────────────────────────────
export const EDUCATION = {
  institution: "VNR Vignana Jyothi Institute of Engineering and Technology",
  degree: "B.Tech, Computer Science and Engineering (Data Science)",
  location: "Hyderabad, India",
  period: "2023 – 2027",
  cgpa: "8.87",
};

// Combined timeline used by the terminal "About" view and Experience section
export const EXPERIENCE = [
  ...WORK_EXPERIENCE.map((w) => ({
    type: "work",
    title: w.title,
    organization: w.organization,
    location: w.location,
    period: w.period,
    description: w.description,
    highlights: w.highlights,
  })),
  {
    type: "leadership",
    title: LEADERSHIP[0].title,
    organization: LEADERSHIP[0].organization,
    location: "Hyderabad, India",
    period: LEADERSHIP[0].period,
    description: LEADERSHIP[0].description,
    highlights: ["Ships to the club's production site", "ML Challenge coordinator, Technovista 2k25", "600+ participants across 9+ events"],
  },
  {
    type: "education",
    title: EDUCATION.degree,
    organization: EDUCATION.institution,
    location: EDUCATION.location,
    period: EDUCATION.period,
    description: `CGPA: ${EDUCATION.cgpa} / 10`,
    highlights: [`CGPA ${EDUCATION.cgpa}`],
  },
];

export const CERTIFICATIONS = [
  { name: "Associate Cloud Engineer", issuer: "Google Cloud", featured: true },
  { name: "Prompt Design in Vertex AI", issuer: "Google Cloud", featured: false },
  { name: "AI Fundamentals", issuer: "IBM SkillsBuild", featured: false },
  { name: "SQL", issuer: "HackerRank", featured: false },
];

export const SYSTEM_PHILOSOPHY = [
  {
    title: "Design for failure",
    description: "Assume every dependency fails. Queues, retries, timeouts and fallbacks go in on day one.",
    icon: "🛡️",
  },
  {
    title: "Guard the model",
    description: "LLM output is untrusted input: validate it, parse it, and give it the least privilege it needs.",
    icon: "🧪",
  },
  {
    title: "APIs are contracts",
    description: "Version from v1, validate at the edge, and never break a client in production.",
    icon: "📐",
  },
  {
    title: "Measure, then optimise",
    description: "Dashboards before guesses. Profile the real bottleneck, then fix that.",
    icon: "📊",
  },
];

export const CURRENTLY_LEARNING = [
  "Agent tooling with MCP and LLM evaluation",
  "Distributed training with PyTorch DDP at cluster scale",
  "System design for high-throughput backends",
  "Drone simulation and perception for AgarSaaS",
];
