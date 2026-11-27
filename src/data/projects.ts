export interface Project {
  id: string;
  title: string;
  category: "Full-Stack Web" | "Systems & Runtimes" | "Developer Tools";
  tagline: string;
  description: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  keyFeatures: string[];
  architectureSnippet?: string;
  githubUrl?: string;
  status: "Project" | "Active";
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
  headline: "Full-Stack Developer",
  email: "noorulahamed07@gmail.com",
  degree: "B.Tech in Information Technology",
  institution: "PSVPEC",
  affiliation: "Anna University",
  graduationYear: "2029",
  location: "Tamil Nadu, India",
  timezone: "IST (UTC+5:30)",
  bio: "B.Tech Information Technology student at PSVPEC, Anna University (Class of 2029). Building full-stack web applications, backend services, and developer tools using Next.js, React, Node.js, TypeScript, and SQLite.",
  githubUrl: "https://github.com/NoorulAhameddev",
  linkedinUrl: "https://www.linkedin.com/in/noorulahamedm/"
};

export const PROJECTS: Project[] = [
  {
    id: "sih2026-sanitation-tracker",
    title: "Sanitation Tracker",
    category: "Full-Stack Web",
    tagline: "Municipal sanitation coordination application built for Smart India Hackathon (SIH).",
    description: "Developed as a Smart India Hackathon (SIH) project. A web platform to help manage municipal sanitation tasks, route logs, and status updates. Uses Node.js with the built-in node:sqlite driver for data storage without external C++ compilation requirements.",
    metrics: [
      { label: "Event", value: "Smart India Hackathon" },
      { label: "Database", value: "Node.js node:sqlite" },
      { label: "Frontend", value: "Tailwind CSS" },
      { label: "Backend", value: "Express REST API" }
    ],
    stack: ["Node.js", "Express", "node:sqlite", "JavaScript", "Tailwind CSS"],
    keyFeatures: [
      "Municipal task dispatch and route tracking interface",
      "Built-in Node 22 SQLite database without external dependencies",
      "Role-based status updates for sanitation crews",
      "REST endpoints for reporting and log inspection"
    ],
    architectureSnippet: `[Frontend UI] -> (REST API) -> [Express Server] -> [node:sqlite Database]`,
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Project"
  },
  {
    id: "gravityclaw",
    title: "GravityClaw",
    category: "Systems & Runtimes",
    tagline: "Background task executor and memory manager with SQLite queue and session fencing.",
    description: "A personal background task runner built with TypeScript and Node.js. Uses SQLite for persistent task queues, session fencing to manage task ordering, and a scoring function to retrieve relevant context from past runs.",
    metrics: [
      { label: "Test Suites", value: "85 Passing" },
      { label: "Tests Passed", value: "1,286" },
      { label: "Storage", value: "SQLite Queue" },
      { label: "Language", value: "TypeScript" }
    ],
    stack: ["TypeScript", "Node.js", "SQLite", "better-sqlite3", "node:sqlite"],
    keyFeatures: [
      "SQLite-backed task queue with atomic transactions",
      "Monotonic session tokens to keep task order consistent",
      "Context retrieval scoring for stored memory notes",
      "Automated test coverage across queue and memory modules"
    ],
    architectureSnippet: `[Task Producer] -> [SQLite Mailbox Queue] -> [Task Worker] -> [Memory Store]`,
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Active"
  },
  {
    id: "free-ai-gateway",
    title: "free-ai-gateway",
    category: "Developer Tools",
    tagline: "Local reverse proxy for coding tools with token compression and multi-provider failover.",
    description: "A local HTTP proxy running on port 4097 that implements an OpenAI-compatible API. Helps developer tools reduce redundant context tokens and routes requests across local and cloud providers with fallback handling.",
    metrics: [
      { label: "Port", value: "4097 (REST /v1)" },
      { label: "Token Savings", value: "Up to 42%" },
      { label: "Fallbacks", value: "3-Tier Routing" },
      { label: "Protocol", value: "OpenAI v1" }
    ],
    stack: ["Node.js", "Express", "HTTP Proxy", "JavaScript"],
    keyFeatures: [
      "Redundant token deduplication for repeated prompts",
      "Fallback routing across local daemons and cloud endpoints",
      "OpenAI-compatible /v1/chat/completions endpoint",
      "Simple token usage logging"
    ],
    architectureSnippet: `[Coding CLI] -> (HTTP :4097) -> [free-ai-gateway] -> [Upstream Provider]`,
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Active"
  },
  {
    id: "aegis-ai",
    title: "Aegis-Ai",
    category: "Full-Stack Web",
    tagline: "Full-stack application built with Next.js 16, React 19, Prisma ORM, and BullMQ.",
    description: "A web platform built with Next.js 16 App Router, React 19, and Prisma ORM. Uses BullMQ and Redis to process background tasks and caches responses for faster repeat lookups.",
    metrics: [
      { label: "Frontend", value: "Next.js 16 / React 19" },
      { label: "ORM", value: "Prisma (PostgreSQL)" },
      { label: "Queue", value: "BullMQ / Redis" },
      { label: "Tests Passed", value: "406 (27 Suites)" }
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma ORM", "PostgreSQL", "BullMQ", "Redis"],
    keyFeatures: [
      "App Router pages and API routes with TypeScript",
      "Background worker queues with Redis and BullMQ",
      "Prisma ORM database schema and migrations",
      "Full unit test suite using Vitest"
    ],
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Project"
  },
  {
    id: "proxima",
    title: "Proxima",
    category: "Developer Tools",
    tagline: "Desktop model testing harness with Electron interface and WebSocket bridge.",
    description: "A desktop application that provides a local testing interface for running and comparing model completions. Features an Electron UI, a local HTTP/WebSocket bridge on port 5005, and client libraries in JavaScript and Python.",
    metrics: [
      { label: "App Shell", value: "Electron + React" },
      { label: "Bridge", value: "Port 5005 (WebSocket)" },
      { label: "SDKs", value: "JavaScript & Python" },
      { label: "Tests Passed", value: "691 (17 Suites)" }
    ],
    stack: ["Electron", "React", "Node.js", "WebSocket", "Python"],
    keyFeatures: [
      "WebSocket streaming on /ws for live response data",
      "Provider switching between local models and APIs",
      "Managed child processes for background helpers",
      "Integration tests with mock servers"
    ],
    architectureSnippet: `[Electron UI] <-> [WebSocket Bridge :5005] <-> [Model Providers]`,
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Project"
  },
  {
    id: "anti-slop-studio",
    title: "anti-slop-studio",
    category: "Developer Tools",
    tagline: "Code audit tool checking React components for clean layouts and design consistency.",
    description: "A tool built with React 19 and Vite that analyzes code files to flag repetitive template patterns, inconsistent spacing, and excessive decorative elements, encouraging cleaner visual structure.",
    metrics: [
      { label: "Framework", value: "React 19 + Vite" },
      { label: "Parser", value: "PostCSS + AST" },
      { label: "Rules", value: "5 Layout Checks" },
      { label: "Export", value: "Markdown Reports" }
    ],
    stack: ["React 19", "Vite", "TypeScript", "Tailwind CSS"],
    keyFeatures: [
      "Scans CSS and JSX for common template clutter",
      "Flags unconstrained margin and padding scales",
      "Outputs clean markdown summary reports",
      "Built with zero-emoji UI standards"
    ],
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Project"
  },
  {
    id: "computer-use-agent",
    title: "computer-use-agent & cactus",
    category: "Systems & Runtimes",
    tagline: "Screen capture and input automation utilities for Windows 11.",
    description: "Desktop automation scripts using DirectX Desktop Duplication API for fast frame capture on Windows 11, paired with Win32 input calls and a PyQt HUD for visual feedback.",
    metrics: [
      { label: "Capture", value: "DirectX Desktop Duplication" },
      { label: "Inputs", value: "Win32 SendInput" },
      { label: "Overlay", value: "PyQt6 HUD" },
      { label: "OS", value: "Windows 11" }
    ],
    stack: ["Python", "C++", "DirectX API", "Win32 API", "PyQt6"],
    keyFeatures: [
      "Fast screen capture via DirectX duplication API",
      "Mouse and keyboard automation with Win32 SendInput",
      "On-screen badge overlay using PyQt6",
      "Target coordinate calculation"
    ],
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Project"
  },
  {
    id: "ferric",
    title: "Ferric",
    category: "Systems & Runtimes",
    tagline: "Terminal client written in Rust using Tokio async runtime and Ratatui TUI.",
    description: "A command-line terminal client built in Rust. Uses Tokio for asynchronous I/O and Ratatui for rendering a multi-pane interface inside the terminal.",
    metrics: [
      { label: "Language", value: "Rust 2021" },
      { label: "Async", value: "Tokio" },
      { label: "Interface", value: "Ratatui TUI" },
      { label: "Build", value: "Cargo Workspace" }
    ],
    stack: ["Rust", "Tokio", "Ratatui", "Cargo"],
    keyFeatures: [
      "Async network streaming with Tokio",
      "Terminal layout with prompt, history, and log panes",
      "Modular multi-crate Cargo workspace structure",
      "Fast native binary compilation"
    ],
    githubUrl: "https://github.com/NoorulAhameddev",
    status: "Project"
  }
];

export const SYSTEM_METRICS = [
  { label: "Degree", value: "B.Tech IT" },
  { label: "Institution", value: "PSVPEC" },
  { label: "University", value: "Anna Univ" },
  { label: "Graduation", value: "2029" },
  { label: "Location", value: "Tamil Nadu" },
  { label: "Projects", value: "8 Repos" }
];
