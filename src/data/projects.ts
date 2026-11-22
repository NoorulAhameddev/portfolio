export interface Project {
  id: string;
  title: string;
  category: "Full-Stack Web" | "Systems & AI Runtimes" | "Autonomous Agents" | "Desktop & Hardware";
  tagline: string;
  description: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  keyFeatures: string[];
  architectureSnippet?: string;
  githubUrl?: string;
  status: "Production Ready" | "Verified" | "Active";
}

export interface UserProfile {
  fullName: string;
  displayName: string;
  moniker: string;
  headline: string;
  email: string;
  degree: string;
  institution: string;
  affiliation: string;
  graduationYear: string;
  location: string;
  timezone: string;
  bio: string;
  githubUrl: string;
  linkedinUrl: string;
}

export const USER_PROFILE: UserProfile = {
  fullName: "Noorul Ahamed Mohamed Abdul Rahuman",
  displayName: "Noorul Ahamed",
  moniker: "Zed",
  headline: "Full-Stack Developer & AI Systems Builder",
  email: "noorulahamed07@gmail.com",
  degree: "B.Tech in Information Technology",
  institution: "PSVPEC",
  affiliation: "Anna University",
  graduationYear: "2029",
  location: "Tamil Nadu, India",
  timezone: "IST (UTC+5:30)",
  bio: "B.Tech Information Technology undergraduate at PSVPEC, Anna University (Class of 2029). A passionate full-stack developer and systems builder who goes far beyond conventional coursework—architecting autonomous multi-agent operating systems, AST token compression proxies, distributed full-stack web platforms, and municipal tracking infrastructure. Passionate about verifiable software engineering, automated testing, and building clean, high-performance software.",
  githubUrl: "https://github.com/NoorulAhameddev",
  linkedinUrl: "https://www.linkedin.com/in/noorulahamedm/"
};

export const PROJECTS: Project[] = [
  {
    id: "sih2026-sanitation-tracker",
    title: "Sanitation Tracker",
    category: "Full-Stack Web",
    tagline: "Municipal civic sanitation management platform built for Smart India Hackathon (SIH).",
    description: "Developed as a Smart India Hackathon (SIH) initiative, Sanitation Tracker is a full-stack civic infrastructure platform designed to coordinate municipal waste management, vehicle dispatch, and citizen sanitation reports. Built with a zero-native-compilation database layer utilizing Node.js native node:sqlite, eliminating fragile external C++ native build toolchain dependencies and ensuring robust, lightweight deployment.",
    metrics: [
      { label: "Initiative", value: "Smart India Hackathon" },
      { label: "Database Driver", value: "Built-in node:sqlite" },
      { label: "Native Compiles", value: "0 External C++ Addons" },
      { label: "Test Status", value: "100% Passed" }
    ],
    stack: ["Node.js", "Express", "node:sqlite", "JavaScript", "Tailwind CSS"],
    keyFeatures: [
      "Zero-native-dependency SQLite storage using Node 22 built-in sqlite driver",
      "Route dispatch and status tracking for municipal sanitation crews and vehicle fleets",
      "Immutable audit log tracking resource allocations and disposal manifests",
      "Policy-safe database migration verified against strict host execution boundaries"
    ],
    architectureSnippet: `[Citizen / Dispatch UI] -> (REST API) -> [Express Backend Service]
                                                   |
                                     [Native node:sqlite Driver]
                                     (Zero C++ Native Compilation)
                                                   |
                                     [Sanitation Audit & Route DB]`,
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Verified"
  },
  {
    id: "gravityclaw",
    title: "GravityClaw",
    category: "Autonomous Agents",
    tagline: "Autonomous personal AI agent OS with transactional mailbox IPC, monotonic session fencing, and WRAI.TH memory.",
    description: "GravityClaw is an autonomous personal AI agent operating system engineered to execute multi-step background tasks with guaranteed state consistency. It features a transactional SQLite mailbox using monotonic session fencing to eliminate queue race conditions, WRAI.TH multi-factor context scoring with contradiction deprecation to prevent memory drift, and RuFlo threat sentinels to mitigate prompt injection and exfiltration attacks.",
    metrics: [
      { label: "Test Suites", value: "85 / 85 Passing" },
      { label: "Unit & Integration Tests", value: "1,286 Passed" },
      { label: "Concurrency Control", value: "Monotonic Fencing" },
      { label: "Threat Sentinel", value: "RuFlo Regex + Heuristics" }
    ],
    stack: ["TypeScript", "Node.js", "SQLite", "better-sqlite3", "node:sqlite", "Vector Search"],
    keyFeatures: [
      "NanoClaw SQLite transactional mailbox with atomic message claiming",
      "Monotonic session fencing tokens preventing out-of-order execution",
      "WRAI.TH multi-factor context retrieval scoring formula with contradiction penalization",
      "RuFlo threat sentinels scanning inbound prompts and outbound tool payloads"
    ],
    architectureSnippet: `[Task Producer] -> (BEGIN IMMEDIATE) -> [NanoClaw Mailbox Queue]
                                          |
                                          v (Fencing Token Check)
[Worker Subagent] <- [Active Lock Granted] <- [Monotonic Session Barrier]
         |
         v
[WRAI.TH Context Scorer] -> [Vector Memory + Deprecation Ledger]`,
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Verified"
  },
  {
    id: "free-ai-gateway",
    title: "free-ai-gateway",
    category: "Systems & AI Runtimes",
    tagline: "OpenAI-compatible reverse proxy with RTK token compression (42% savings) and multi-tier zero-auth failover.",
    description: "A local reverse proxy designed to sit in front of developer coding agents (Claude Code CLI, Ferric, and local agent swarms). Implements RTK (Redundant Token Reduction) compression by analyzing prompt AST frequency to strip repetitive boilerplate, while orchestrating three-tier failover across local frontier daemons, cloud proxies, and offline GGUF servers.",
    metrics: [
      { label: "Token Savings", value: "Up to 42%" },
      { label: "Local Port", value: "4097 (REST /v1)" },
      { label: "Routing Tiers", value: "3-Tier Automatic" },
      { label: "Auth Mode", value: "Zero-Auth Developer Fallback" }
    ],
    stack: ["Node.js", "Express", "RTK Token Engine", "AST Frequency Parser", "HTTP Proxy"],
    keyFeatures: [
      "Sliding-window token cache reducing repetitive developer prompt overhead",
      "Tier 1 OpenCode frontier model routing (DeepSeek V3, Kimi K1.5)",
      "Tier 2 Kilo AI API cloud fallback and Tier 3 local LM Studio GGUF offline failover",
      "Live telemetry metrics tracking compressed tokens, savings ratio, and request latency"
    ],
    architectureSnippet: `[Claude Code CLI] -> (HTTP :4097) -> [free-ai-gateway]
                                             |
                                  [RTK Compression Engine]
                                  (Sliding Window Deduplication)
                                             |
                         +-------------------+-------------------+
                         |                   |                   |
                         v                   v                   v
                 [Tier 1: OpenCode]   [Tier 2: Kilo AI]   [Tier 3: LM Studio]`,
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Verified"
  },
  {
    id: "aegis-ai",
    title: "Aegis-Ai",
    category: "Full-Stack Web",
    tagline: "Enterprise multimodal AI platform on Next.js 16, React 19, Prisma ORM, BullMQ, and Redis semantic cache.",
    description: "Enterprise-grade multimodal artificial intelligence platform architected as a high-performance monorepo. Employs Next.js 16 App Router and React 19, backed by BullMQ background distributed worker queues, Redis semantic caching, AES-256-GCM authenticated secret encryption, and runtime prompt injection sentinels.",
    metrics: [
      { label: "Test Suites", value: "27 / 27 Passing" },
      { label: "Tests Executed", value: "406 Passed" },
      { label: "TypeScript Validation", value: "0 Compiler Errors" },
      { label: "Security Encryption", value: "AES-256-GCM 32-Byte" }
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma ORM", "PostgreSQL", "BullMQ", "Redis"],
    keyFeatures: [
      "Monorepo architecture with clean boundaries across web client, server, and workers",
      "Distributed job queue handling heavy RAG embeddings and video processing via BullMQ",
      "Normalized AES-256-GCM encryption with 32-byte key authentication for sensitive credentials",
      "Prompt injection filters protecting vector search and LLM context pipelines"
    ],
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Verified"
  },
  {
    id: "proxima",
    title: "Proxima",
    category: "Systems & AI Runtimes",
    tagline: "Desktop multi-model AI harness with Electron GUI, high-speed WebSocket bridge, and unified SDK bindings.",
    description: "Proxima provides a local developer desktop harness for running, comparing, and chaining multiple AI models with real-time streaming. Features an Electron desktop interface, an HTTP REST API and WebSocket bridge on port 5005, and dual JavaScript and Python SDKs backed by deterministic event loop lifecycle management.",
    metrics: [
      { label: "Integration Suites", value: "17 / 17 Passing" },
      { label: "Tests Executed", value: "691 Passed" },
      { label: "WebSocket Bridge", value: "Port 5005 (/ws)" },
      { label: "SDK Support", value: "TypeScript / Python" }
    ],
    stack: ["Electron", "React", "Node.js CommonJS", "WebSocket (ws)", "Python SDK"],
    keyFeatures: [
      "Bi-directional WebSocket streaming on /ws for agent status and model completions",
      "Event loop deterministic child process management preventing Node event starvation",
      "Multi-provider model selector supporting local daemons, OpenAI, and Anthropic APIs",
      "End-to-end integration test runner with automated environment capability detection"
    ],
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Verified"
  },
  {
    id: "anti-slop-studio",
    title: "anti-slop-studio",
    category: "Full-Stack Web",
    tagline: "Heuristic frontend design auditor evaluating React code against strict anti-generic architectural rules.",
    description: "An automated design system and AST code auditor built with React 19 and Vite. Analyzes frontend codebases to detect and eliminate generic AI design patterns ('slop'), enforcing crisp typography scales, restrained color palettes, high-contrast layouts, and zero-emoji compliance across generated components.",
    metrics: [
      { label: "Audit Rules", value: "5 Redline Anti-Slop Rules" },
      { label: "Emoji Policy", value: "Strictly Zero Emojis" },
      { label: "AST Engine", value: "PostCSS + TypeScript Parser" },
      { label: "Export Support", value: "Markdown & JSON Reports" }
    ],
    stack: ["React 19", "Vite", "TypeScript", "Tailwind CSS", "PostCSS AST"],
    keyFeatures: [
      "Deterministic redline checks targeting excessive pill badges, harsh drop shadows, and unprincipled spacing",
      "Zero-emoji UI token normalization across design tokens and component catalogs",
      "Instant visual scorecards highlighting template debt and layout slop",
      "Exportable markdown audit reports for direct inclusion in CI/CD pipelines"
    ],
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Verified"
  },
  {
    id: "computer-use-agent",
    title: "computer-use-agent & cactus",
    category: "Desktop & Hardware",
    tagline: "DirectX GPU screen duplication (<5ms), Win32 raw inputs, Set-of-Marks visual grounding, and PyQt HUD.",
    description: "A low-latency desktop automation runtime for Windows 11. Bypasses standard slow desktop capture methods by tapping directly into the DirectX Desktop Duplication API to achieve sub-5ms frame grabs, injects raw Win32 mouse and keyboard hardware inputs, and overlays an interactive visual Set-of-Marks grid with a PyQt translucent HUD.",
    metrics: [
      { label: "Frame Duplication", value: "<5ms Latency (DirectX)" },
      { label: "Input Precision", value: "Win32 Raw Hardware" },
      { label: "Visual Grounding", value: "Set-of-Marks Badges" },
      { label: "HUD Interface", value: "PyQt Translucent Overlay" }
    ],
    stack: ["Python", "C++", "DirectX Desktop Duplication API", "Win32 API", "PyQt6"],
    keyFeatures: [
      "DirectX GPU surface duplication streaming raw frame buffers without CPU copy penalties",
      "Hardware-level Win32 SendInput dispatch for pixel-perfect cursor movement and keystrokes",
      "Set-of-Marks bounding badge injection for vision-language agent grounding",
      "Anti-jitter motion filtering and visual verification feedback loop"
    ],
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Active"
  },
  {
    id: "ferric",
    title: "Ferric",
    category: "Systems & AI Runtimes",
    tagline: "Systems-level Rust coding agent built on Tokio async runtimes with a responsive Ratatui terminal TUI.",
    description: "A high-performance terminal coding agent written in Rust. Utilizes Tokio for asynchronous I/O and streaming model responses, paired with a Ratatui terminal interface to deliver a distraction-free, low-latency development environment directly in the developer's console.",
    metrics: [
      { label: "Language", value: "Rust 2021 Edition" },
      { label: "Async Runtime", value: "Tokio" },
      { label: "TUI Interface", value: "Ratatui" },
      { label: "Architecture", value: "Multi-Crate Cargo Workspace" }
    ],
    stack: ["Rust", "Tokio", "Ratatui", "Cargo", "Claude API"],
    keyFeatures: [
      "Non-blocking async streaming parser for rapid token rendering in the terminal",
      "Custom multi-pane Ratatui layout with diff inspector, history pane, and command prompt",
      "Cargo workspace isolation separating core engine, client protocols, and TUI widgets",
      "Direct integration with local free-ai-gateway proxy"
    ],
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Active"
  }
];

export const SYSTEM_METRICS = [
  { label: "Undergraduate Degree", value: "B.Tech IT" },
  { label: "Affiliation", value: "Anna University" },
  { label: "Target Graduation", value: "Class of 2029" },
  { label: "Verified Repositories", value: "15 Hubs" },
  { label: "Automated Tests", value: "2,700+ Pass" },
  { label: "Hackathon Track", value: "SIH Tracker" }
];
