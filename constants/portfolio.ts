export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Credentials", href: "#credentials" },
  { label: "Writing", href: "#writing" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export const heroCopy = {
  name: "Jatin Panghal",
  role: "Software Development Engineer",
  intro:
    "I build intelligent, user-centric software with a focus on agentic AI, reliable APIs, and polished interfaces that scale.",
  location: "Hyderabad, India",
  availability: "Open to exciting ideas and collaborations.",
  currently: "Designing trustworthy AI systems for high-stakes teams.",
};

export const marqueeWords = [
  "Agentic AI",
  "Next.js",
  "FastAPI",
  "GenAI",
  "Motion Design",
  "TypeScript",
  "API Design",
  "Three.js",
];

export const aboutCopy = {
  headline: "I ship production-ready AI products with strong UX and clean engineering.",
  summary:
    "I am a software development engineer with 1 year of experience at Cognida.ai, focusing on software development and agentic AI. I bring hands-on experience in UI/UX, frontend engineering, API design, ML, and GenAI—bridging product vision with reliable implementation.",
};

export const aboutStats = [
  { label: "Experience", value: "1+ years" },
  { label: "Focus", value: "Agentic AI" },
  { label: "Anthropic certified", value: "Claude Architect" },
  { label: "AceHack 3.0", value: "Top 10 of 270+" },
];

/** `core` renders highlighted; `span` sets the bento width on large screens (of 6). */
export const skillGroups: { title: string; blurb: string; core: string[]; items: string[]; span: 2 | 3 | 4 }[] = [
  {
    title: "AI & Agents",
    blurb: "Agentic systems that hold up in production: orchestration, retrieval, tools and evals.",
    core: ["Agentic AI", "Claude API & Agent SDK", "Model Context Protocol (MCP)", "RAG"],
    items: [
      "Graph-based orchestration (LangGraph)",
      "Prompt engineering & structured outputs",
      "Context management",
      "Evals",
      "OpenAI APIs",
      "Whisper speech-to-text",
      "Claude Code",
    ],
    span: 4,
  },
  {
    title: "Machine learning",
    blurb: "Unsupervised models and fine-tuning where a prompt isn't enough.",
    core: ["Anomaly detection"],
    items: ["Isolation Forest", "K-Means", "Local Outlier Factor", "LLM fine-tuning (Llama)"],
    span: 2,
  },
  {
    title: "Backend & systems",
    blurb: "Typed APIs, real-time delivery and background work that scales.",
    core: ["Python", "FastAPI", "PostgreSQL", "WebSockets"],
    items: ["Django", "Flask", "Node.js / Express", "Redis", "Celery", "SQLAlchemy / TypeORM", "MySQL", "JWT & OAuth", "REST API design"],
    span: 3,
  },
  {
    title: "Frontend & motion",
    blurb: "Fast, accessible interfaces with motion and 3D that serve the product.",
    core: ["TypeScript", "React", "Next.js"],
    items: ["TanStack Query", "Tailwind CSS", "Framer Motion", "Three.js / R3F", "Responsive design"],
    span: 3,
  },
  {
    title: "Design",
    blurb: "From wireframe to design system.",
    core: ["UI/UX design"],
    items: ["Figma", "Design systems", "Prototyping"],
    span: 3,
  },
  {
    title: "Web3 & security",
    blurb: "Tamper-evident systems and secure-by-default code.",
    core: ["Solidity"],
    items: ["Web3.js", "Truffle & Ganache", "Distributed-systems scalability", "Security automation (Python)", "Encryption (Fernet / AES)"],
    span: 3,
  },
];

export type Project = {
  slug: string;
  title: string;
  kind: string;
  accent: string;
  tagline: string;
  description: string;
  stack: string[];
  github: string;
  /** hosted demo URL, once deployed */
  live?: string;
  /** full product-demo video (case study, with controls) */
  video?: string;
  /** short muted loop for the card; falls back to `video`, then `poster` */
  preview?: string;
  poster: string;
  /** what the hosted demo is, when it differs from the original build */
  rebuild?: string;
  team?: string;
  caseStudy: {
    problem: string;
    approach: string[];
    outcome: string;
  };
};

export const projects: Project[] = [
  {
    slug: "agent-factory",
    title: "Agent Factory",
    kind: "AI / Agents",
    accent: "#ff8a3d",
    tagline: "Build teams of AI agents on a canvas and run them on your own PC, on a Claude plan.",
    description:
      "A visual builder for multi-agent teams: drag agents onto a canvas, give them tools, add a team lead that delegates and approval gates, then run the team on demand or on a schedule.",
    stack: ["TypeScript", "React Flow", "Express", "MCP", "Claude Code", "ffmpeg + Whisper"],
    github: "https://github.com/jatin4114/agent-factory",
    poster: "/projects/agent-factory-poster.jpg",
    team: "Built for my own daily work: it runs my content pipeline, from one recorded video to edits, clips, thumbnails and posts.",
    caseStudy: {
      problem:
        "Agent frameworks expect you to write code and pay per API call, and most of them post or send things with no human check. I wanted agent teams I could design visually, run on the Claude plan I already pay for, and trust with real accounts.",
      approach: [
        "A React Flow canvas with undo/redo, auto-layout and an inspector for each agent's instructions, model, tools and approval policy. An Architect drafts a whole team from a plain-language request.",
        "Each agent runs as a Claude Code session, so a Pro/Max plan covers it with no API key. The app's own tools reach every agent through a per-agent MCP endpoint.",
        "Workers wired to a team lead become its tools: the lead plans, fans work out in parallel, reviews it and delivers.",
        "Anything that posts, sends or spends waits for approval, and runs are checkpointed so a closed app resumes with no repeated side effects.",
        "Real tools: ffmpeg + Whisper editing (a long video to a captioned 9:16 short in one call), social posting, web research, sandboxed files and long-term memory.",
      ],
      outcome:
        "A local agent platform I use every day: a Content Team turns one video into every post, and an Idea Team scouts trends each morning.",
    },
  },
  {
    slug: "llm-gateway",
    title: "LLM Gateway",
    kind: "Backend / Platform",
    accent: "#6b8cff",
    tagline: "An OpenAI-compatible gateway in Go with routing, fallback, rate limits and budgets.",
    description:
      "A self-hosted gateway in front of many LLM providers. Point any OpenAI SDK at it by changing the base URL and get routing, failover, per-tenant limits, cost budgets, caching and metrics.",
    stack: ["Go", "Redis", "OpenTelemetry", "Prometheus", "Kubernetes", "Helm"],
    github: "https://github.com/jatin4114/llm-gateway",
    poster: "/projects/llm-gateway-poster.jpg",
    team: "Load-tested on Oracle Kubernetes Engine: 510 req/s streaming with 30% of upstream calls failing and zero client errors.",
    caseStudy: {
      problem:
        "Teams calling LLMs directly have no single place for failover, rate limits, spend control or usage data, so one provider outage or runaway script becomes an incident or a surprise bill.",
      approach: [
        "A stateless Go service that speaks the OpenAI API, so clients change only their base URL. Routes map model aliases to OpenAI, Anthropic, Ollama/vLLM or any compatible API.",
        "Fallback chains with circuit breakers and per-attempt timeouts. For streams the router reads the first chunk before committing, so if a provider dies early the next one takes over and the client never notices.",
        "Per-tenant RPM and TPM limits and monthly USD budgets in Redis, a response cache, and usage metering through a stream to a separate worker.",
        "OpenTelemetry traces and Prometheus metrics, a Helm chart with HPA, and a CI pipeline that installs it into a real Kubernetes cluster for end-to-end tests.",
      ],
      outcome:
        "In benchmarks the gateway adds about 1–2 ms at p99. On OKE it scaled from 2 to 6 pods under load, and the load test also found a Redis memory limit that is now documented open work.",
    },
  },
  {
    slug: "rag-recall",
    title: "Rag-recall",
    kind: "AI / Retrieval",
    accent: "#b18cff",
    tagline: "Ask questions about your own documents and get cited answers, measured by an eval gate.",
    description:
      "A retrieval-augmented question-answering system that runs fully on your machine: hybrid search, reranking, cited answers that abstain when the documents don't say, and an evaluation suite in CI.",
    stack: ["Python", "FastAPI", "SQLite FTS5", "ONNX", "Ollama", "pytest"],
    github: "https://github.com/jatin4114/Rag-recall",
    poster: "/projects/rag-recall-poster.jpg",
    caseStudy: {
      problem:
        "Most RAG demos embed chunks, take the top few and hope. Answers come back confident and uncited, and nobody measures whether retrieval actually finds the right passage.",
      approach: [
        "Heading-aware chunking of Markdown, text, HTML and PDF, with incremental re-indexing by content hash.",
        "Hybrid retrieval: vector search and BM25 (SQLite FTS5) fused with reciprocal rank fusion, then a cross-encoder reranker, MMR diversification and neighbour expansion under a token budget.",
        "Grounded answers with numbered citations and a groundedness score; the model abstains when the documents don't contain the answer. Follow-ups are rewritten into standalone questions.",
        "A labelled question set, a retrieval ablation and a CI quality gate, plus a CLI, a streaming REST API, a small web chat, Prometheus metrics and Docker.",
      ],
      outcome:
        "On its eval set, hybrid search plus reranking reaches recall@1 of 1.00 (BM25 alone: 0.875), and answers from a 3B local model are 96.9% accurate with correct abstentions every time.",
    },
  },
  {
    slug: "logdefend",
    title: "LogDefend.AI",
    kind: "AI / Security",
    accent: "#c8ff2e",
    tagline: "Insights beyond logs: anomaly detection and AI threat triage for web servers.",
    description:
      "AI-powered log analytics that detects anomalies, highlights threats, and provides resolution guidance with a clean, user-friendly interface.",
    stack: ["Isolation Forest", "K-Means", "LOF", "GPT-3.5", "Llama", "Django"],
    github: "https://github.com/jatin4114/logDefend",
    video: "/videos/logdefend.mp4",
    preview: "/videos/logdefend-loop.mp4",
    poster: "/videos/logdefend-poster.jpg",
    rebuild:
      "Rebuilt as a browser-first Next.js app: a from-scratch TypeScript Isolation Forest, attack signatures and behaviour rules, with optional LLM triage via an API route.",
    team: "Built with my team at AceHack 3.0 (2024): 7th of 270+ teams, a top-10 finish.",
    caseStudy: {
      problem:
        "Website logs are huge and only readable by developers, so attacks like SQL injection, DoS and XSS hide in plain sight until they escalate.",
      approach: [
        "Parse raw access logs into structured features: referrer, user agent, status, method, size and time.",
        "Score every request with unsupervised models (Isolation Forest, K-Means clustering, Local Outlier Factor) to surface outliers without labelled data.",
        "Send flagged lines to GPT-3.5 and a fine-tuned Llama model to explain the likely threat and suggest a fix in plain language.",
        "Encrypt stored user data with Fernet (AES) symmetric encryption.",
      ],
      outcome:
        "A dashboard that turns raw logs into charts, flagged requests and actionable remediation, usable by non-developers.",
    },
  },
  {
    slug: "blogrr",
    title: "Blogrr",
    kind: "Full-stack / Real-time",
    accent: "#ff7ad9",
    tagline: "A blogging platform with comments and real-time direct and group chat.",
    description:
      "A full-stack blogging platform with secure auth, real-time comments, rich content, and a modern, responsive UI.",
    stack: ["FastAPI", "PostgreSQL", "WebSockets", "Redis", "Celery", "JWT"],
    github: "https://github.com/jatin4114/blogrr",
    video: "/videos/blogrr.mp4",
    preview: "/videos/blogrr-loop.mp4",
    poster: "/videos/blogrr-poster.jpg",
    rebuild:
      "Rebuilt as a zero-setup Next.js demo: browser-persisted data with live cross-tab sync for chat, presence, typing and read receipts.",
    caseStudy: {
      problem:
        "Most blog platforms stop at posts and comments. Blogrr adds conversation: readers and writers can message each other directly or in groups.",
      approach: [
        "FastAPI + SQLAlchemy on PostgreSQL for users, posts, comments, contacts and group chats, with JWT auth, bcrypt hashing and Google OAuth.",
        "A single multiplexed WebSocket per client carries direct messages, group messages and online-presence updates.",
        "Redis and Celery workers handle message delivery in the background so the API stays responsive.",
        "Timezone-aware timestamps, image messages and unread-message notifications.",
      ],
      outcome:
        "A blog that doubles as a community, with chat that stays consistent across devices and time zones.",
    },
  },
  {
    slug: "evoting",
    title: "Blockchain-Based Voting System",
    kind: "Web3 / Full-stack",
    accent: "#2dd4bf",
    tagline: "Tamper-proof elections for colleges and small organisations.",
    description:
      "A decentralized and transparent e-voting platform for colleges and small-scale elections, designed to prevent vote tampering and strengthen trust.",
    stack: ["Solidity", "Truffle", "Web3.js", "Express", "TypeORM", "React"],
    github: "https://github.com/jatin4114/Evoting_sem5",
    video: "/videos/evoting.mp4",
    preview: "/videos/evoting-loop.mp4",
    poster: "/videos/evoting-poster.jpg",
    rebuild:
      "Rebuilt as Ballotchain, a Next.js demo with a SHA-256 proof-of-work ledger in the browser, a live officer/voter flow and a tamper-detection explorer.",
    caseStudy: {
      problem:
        "Small elections (college councils, clubs) run on spreadsheets or paper, which makes results easy to dispute and votes easy to tamper with.",
      approach: [
        "An Election smart contract in Solidity stores candidates and votes on an Ethereum chain (Ganache via Truffle), so cast votes cannot be altered.",
        "An Express + TypeORM API on MySQL manages voter accounts; admins verify voters before they can vote.",
        "Admins start and end polls; results are read straight from the chain and charted.",
        "Passwords are bcrypt-hashed and sessions use JWT cookies to prevent identity theft.",
      ],
      outcome:
        "A transparent voting flow where every vote is verifiable and results can't be edited after the fact.",
    },
  },
  {
    slug: "preview-env-operator",
    title: "Preview Env Operator",
    kind: "Cloud / Kubernetes",
    accent: "#7dd3fc",
    tagline: "A Kubernetes operator that gives every pull request its own short-lived environment.",
    description:
      "A PreviewEnvironment custom resource becomes an isolated namespace with a Deployment, Service and Ingress, shared secrets copied in, and everything deleted when its TTL runs out.",
    stack: ["Go", "controller-runtime", "Kubernetes CRDs", "envtest", "Helm", "GitHub Actions"],
    github: "https://github.com/jatin4114/preview-env-operator",
    poster: "/projects/preview-env-operator-poster.jpg",
    team: "Built to learn how operators work under the hood: the secret sync started on raw client-go before I ported it to controller-runtime.",
    caseStudy: {
      problem:
        "Reviewing a pull request is easier when you can click it running, but hand-made preview environments are slow to set up and easy to forget, so they pile up and cost money.",
      approach: [
        "A v1alpha1 CRD with printer columns and CEL validation rules, so bad specs are rejected by the API server before the operator sees them.",
        "A reconciler that creates the namespace, Deployment, Service and Ingress with CreateOrUpdate, setting only the fields it owns, and reports Ready, Progressing and Degraded conditions on the status subresource.",
        "A finalizer instead of owner references for the namespace (garbage collection can't follow a cluster-scoped to namespaced owner), and TTL handled as an exact requeue rather than a cron.",
        "A secret-sync controller, Prometheus metrics, an envtest suite against a real API server, a kind end-to-end test, a multi-arch image and a Helm chart.",
      ],
      outcome:
        "One YAML file per pull request gives a live URL that cleans itself up. Along the way I hit and fixed the classic operator bugs: hot reconcile loops, orphaned namespaces and stale cache reads.",
    },
  },
  {
    slug: "freddy",
    title: "Freddy",
    kind: "AI / Personal",
    accent: "#f5a524",
    tagline: "A companion for my room that knows my routine, greets me in Hinglish and gets me out of bed.",
    description:
      "A personal assistant on my PC and phone: it recognises me at the desk, talks with a local voice and LLM, runs a hard-to-ignore alarm with music and lights, and keeps my reminders.",
    stack: ["Python", "OpenCV", "Ollama", "Kokoro TTS", "Flutter", "Supabase"],
    github: "https://github.com/jatin4114/freddy",
    poster: "/projects/freddy-poster.jpg",
    team: "Built for myself and used every day. The public repository leaves out my personal data and secrets.",
    caseStudy: {
      problem:
        "Phone alarms are easy to snooze, reminders get lost across apps, and I wanted an assistant that runs on my own hardware instead of sending my camera and voice to the cloud.",
      approach: [
        "On-device face recognition (OpenCV YuNet + SFace) so it greets only me, and stores face signatures, never photos.",
        "A local LLM (gemma3:4b on Ollama) writes each line from the facts of the moment, spoken in a Hinglish voice with Kokoro TTS.",
        "An alarm that connects the Bluetooth speaker early, preloads a song, ramps volume and smart bulbs, and hands off to a phone backup alarm and watch buzz if I don't stop it.",
        "A Flutter Android app synced over Supabase realtime with row-level security: reminders, last night's sleep from Health Connect, chat and live PC status, with settings drawn from one schema the PC publishes.",
      ],
      outcome:
        "A system I rely on every morning. Building it taught me that for an alarm, reliability work (fallbacks, a supervisor, a backup device) matters far more than features.",
    },
  },
];

export const experiences = [
  {
    role: "Software Development Engineer",
    company: "Cognida.ai",
    period: "January 2025 — Present",
    summary:
      "Building agentic AI workflows, production features, and scalable services with a focus on reliability and UX polish.",
  },
  {
    role: "AI/ML Intern",
    company: "Medoc Health IT Pvt Ltd",
    period: "June 2024 — November 2024",
    summary:
      "Worked on AI-based medical prescription flows using OpenAI Whisper, chat completions, and domain-focused ML pipelines.",
  },
];

export const contactLinks = [
  {
    label: "Email",
    value: "jatinpanghal.dev@gmail.com",
    href: "mailto:jatinpanghal.dev@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/jatinpanghal",
    href: "https://www.linkedin.com/in/jatinpanghal/",
  },
  {
    label: "GitHub",
    value: "github.com/jatin4114",
    href: "https://github.com/jatin4114",
  },
  {
    label: "GitHub Alt",
    value: "github.com/jatinpx",
    href: "https://github.com/jatinpx",
  },
];

/* ───────────────── Depth sections ─────────────────
 * Items marked `draft: true` render in dev with a DRAFT badge and are hidden in
 * production builds (see lib/draft.ts). Replace the placeholder text with real
 * details, then delete `draft: true`.
 */

export const nowItems = [
  { label: "Building", text: "Agentic AI workflows and production features at Cognida.ai." },
  { label: "Shipping", text: "Agent Factory, an LLM gateway in Go, a measured RAG system and a Kubernetes operator, all open source." },
  { label: "Exploring", text: "3D and motion on the web: WebGL, react-three-fiber and scroll-driven storytelling." },
];

export const services = [
  {
    title: "AI features & agents",
    text: "LLM-powered features, agentic workflows, retrieval and evaluation, wired into real products with guardrails.",
  },
  {
    title: "Full-stack product",
    text: "From schema to UI: typed APIs, auth, background jobs and real-time features that hold up in production.",
  },
  {
    title: "Interfaces & motion",
    text: "Interfaces that feel crafted: design systems, motion and 3D that serve the product, not distract from it.",
  },
];

export const education: { degree: string; school: string; period: string; detail?: string; draft?: boolean }[] = [
  {
    degree: "B.E., Computer Science & Engineering",
    school: "Chandigarh University",
    period: "2021 — 2025",
  },
];

export const achievements: { title: string; event: string; year: string; detail: string; draft?: boolean }[] = [
  {
    title: "Top 10 · 7th of 270+ teams",
    event: "AceHack 3.0 · UEM Jaipur",
    year: "2024",
    detail:
      "A 24-hour national hackathon. My team built LogDefend.AI, AI-powered log anomaly detection with LLM threat triage, and finished 7th among 270+ teams from across India.",
  },
];

type Certification = { name: string; issuer: string; date?: string; url: string; draft?: boolean };

export const certifications: Certification[] = [
  {
    name: "Claude Certified Architect – Foundations (CCA-F)",
    issuer: "Anthropic",
    url: "https://www.credly.com/badges/327a6d22-c56e-488e-9276-66058afeaae0/public_url",
  },
  {
    name: "IBM Full Stack Software Developer (Professional Certificate)",
    issuer: "IBM",
    url: "https://www.coursera.org/account/accomplishments/professional-cert/LZTMPEHVX4X4",
  },
  {
    name: "Build & Deploy AI Applications with Python & Flask",
    issuer: "IBM",
    date: "Jul 2023",
    url: "https://www.coursera.org/account/accomplishments/verify/54YM89ZWHCZN",
  },
];

/** The hero chip; it links down to #credentials. */
export const featuredCredential = {
  name: "Claude Certified Architect",
  issuer: "Anthropic",
};

/* ───────────────── LinkedIn writing ─────────────────
 * Paste real posts here (title = first line or a short headline, excerpt = 1–2
 * sentences, url = the post's "Copy link to post"). Drafts are hidden in production.
 */
export type LinkedInPost = {
  title: string;
  excerpt: string;
  date: string;
  url: string;
  kind: "Post" | "Article" | "Newsletter";
  tags: string[];
  draft?: boolean;
};

export const linkedin = {
  profile: "https://www.linkedin.com/in/jatinpanghal/",
  activity: "https://www.linkedin.com/in/jatinpanghal/recent-activity/all/",
  blurb: "Notes on building with AI: agents, evals, product craft and what actually ships.",
  /** newest first; issue numbers count up from the oldest */
  posts: [
    {
      title: "Notes from ET TechGig DevNext '26",
      excerpt:
        "Last Saturday, I attended ET TechGig DevNext '26 at The Park, Hyderabad. The big takeaway: a production-grade AI agent is far harder to build than a demo, from state and memory to the gap between dev and production.",
      date: "Nov 25, 2026",
      url: "https://www.linkedin.com/posts/jatinpanghal_devnext26-etdevnext-agenticai-ugcPost-7531385515728592897--Fje/",
      kind: "Post",
      tags: ["Agentic AI", "Multi-Agent Systems", "DevNext26"],
    },
    {
      title: "Four years, and officially graduated",
      excerpt:
        "Four years. September 23rd, 2026, I officially graduated from Chandigarh University. Thank you, Chandigarh University, for the chaos and the memories. Adiós.",
      date: "Sep 29, 2026",
      url: "https://www.linkedin.com/posts/jatinpanghal_four-years-september-23rd-2026-i-officially-ugcPost-7510706480204124160-ZyQ2/",
      kind: "Post",
      tags: ["Graduation", "Chandigarh University"],
    },
    {
      title: "Claude Certified Architect – Foundations",
      excerpt:
        "Excited to share that I've earned the Claude Certified Architect - Foundations (CCA-F) certification from Anthropic.",
      date: "Jul 8, 2026",
      url: "https://www.linkedin.com/posts/jatinpanghal_claude-anthropic-ai-ugcPost-7480645759126700032-2Bkg/",
      kind: "Post",
      tags: ["Claude", "Anthropic", "MCP"],
    },
    {
      title: "AI's boom phase, and the correction that follows",
      excerpt:
        "We are in the absolute boom phase of AI right now. Subsidised usage and VC money won't last: expect a turn toward ROI and efficiency, and stop treating token usage as a productivity KPI.",
      date: "May 13, 2026",
      url: "https://www.linkedin.com/posts/jatinpanghal_we-are-in-the-absolute-boom-phase-of-ai-right-ugcPost-7460407003006517248-o9Yy/",
      kind: "Post",
      tags: ["AI", "GenAI", "ROI"],
    },
    {
      title: "Your RAG problem is redundancy, not embeddings",
      excerpt:
        "Most teams building RAG systems at scale are quietly shipping a retrieval problem. Top-k similarity returns near-duplicates; Maximal Marginal Relevance (MMR) balances relevance against diversity.",
      date: "Mar 16, 2026",
      url: "https://www.linkedin.com/posts/jatinpanghal_most-teams-building-rag-systems-at-scale-share-7439113780770349056-0FJl/",
      kind: "Post",
      tags: ["RAG", "Retrieval", "LLM"],
    },
    {
      title: "70% of your global state is a lie",
      excerpt:
        "70% of Your Global State is a lie! TanStack Query isn't a fetch utility, it's a cache-sync engine: map business events to targeted invalidations with schema-driven query keys.",
      date: "Feb 23, 2026",
      url: "https://www.linkedin.com/posts/jatinpanghal_frontendarchitecture-react-softwareengineering-share-7431779721459195904-X9xQ/",
      kind: "Post",
      tags: ["Frontend Architecture", "React", "TanStack Query"],
    },
    {
      title: "The “Manual Agent” Trap: Why Your AI Orchestration is Failing",
      excerpt:
        "Building agentic AI systems today often feels like conducting an orchestra where every musician is in a different room. The hard part isn't the model, it's orchestration: shared state, retries and non-linear workflows.",
      date: "Feb 15, 2026",
      url: "https://www.linkedin.com/pulse/manual-agent-trap-why-your-ai-orchestration-failing-jatin-panghal-si3of",
      kind: "Article",
      tags: ["Agentic AI", "Orchestration", "LangGraph"],
    },
  ] satisfies LinkedInPost[] as LinkedInPost[],
};

export const githubAccounts = ["jatin4114", "jatinpx"];

export const faqs = [
  {
    q: "Can I try your projects live?",
    a: "Yes. Each project is being rebuilt as a hosted demo, and the live links appear in the case studies as they go up. The source is on GitHub.",
  },
  {
    q: "What are you excited about?",
    a: "AI-first ideas: agents, distributed systems and products built with real engineering craft. I'm also up for creative collaborations.",
  },
  {
    q: "Where are you based?",
    a: "Hyderabad, India, and comfortable collaborating across time zones.",
  },
];
