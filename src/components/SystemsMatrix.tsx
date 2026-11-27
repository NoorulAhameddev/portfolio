"use client";

import React from "react";
import { Code2, Globe, Database, Terminal } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: { name: string; description: string }[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: <Code2 className="w-4 h-4 text-[#c8965a]" />,
    skills: [
      { name: "TypeScript / JavaScript", description: "Primary language for frontend and backend applications" },
      { name: "C", description: "Academic foundation, memory management, and data structures" },
      { name: "Rust", description: "Systems programming, CLI applications, and Tokio async runtime" },
      { name: "Python", description: "Automation scripts, SDKs, and local tooling" }
    ]
  },
  {
    title: "Frontend Development",
    icon: <Globe className="w-4 h-4 text-[#c8965a]" />,
    skills: [
      { name: "Next.js (App Router)", description: "Server components, routing, and full-stack web applications" },
      { name: "React 19", description: "Component state, hooks, and clean UI interfaces" },
      { name: "Tailwind CSS", description: "Responsive layouts, design tokens, and utility styling" },
      { name: "HTML5 & CSS3", description: "Semantic markup, modern layout techniques, and accessibility" }
    ]
  },
  {
    title: "Backend & Databases",
    icon: <Database className="w-4 h-4 text-[#c8965a]" />,
    skills: [
      { name: "Node.js & Express", description: "REST APIs, middleware, and backend server routing" },
      { name: "SQLite", description: "Local database storage using native node:sqlite and better-sqlite3" },
      { name: "PostgreSQL & Prisma ORM", description: "Relational database models, migrations, and queries" },
      { name: "Redis & BullMQ", description: "Key-value caching and background job queues" }
    ]
  },
  {
    title: "Developer Tools & Environment",
    icon: <Terminal className="w-4 h-4 text-[#c8965a]" />,
    skills: [
      { name: "Git & GitHub", description: "Version control, branching, commits, and repository management" },
      { name: "Vitest & Jest", description: "Unit testing, integration testing, and test automation" },
      { name: "Electron", description: "Desktop application wrappers and local IPC bridges" },
      { name: "PowerShell & Bash", description: "Terminal scripting, package management, and system automation" }
    ]
  }
];

export function SystemsMatrix() {
  return (
    <section id="systems" className="py-16 border-b border-white/[0.08] bg-[#0a0906]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#faf7f3] font-mono uppercase tracking-tight">
            Skills & Technologies
          </h2>
          <p className="mt-1 text-sm text-[#8d8780] font-mono">
            Languages, frameworks, databases, and tools I work with.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-white/[0.08] bg-[#121110] p-6"
            >
              {/* Header */}
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 rounded border border-white/[0.06] bg-[#181614]">
                  {category.icon}
                </div>
                <h3 className="text-base font-bold font-mono text-[#faf7f3]">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-2.5 font-mono">
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3 rounded border border-white/[0.04] bg-[#0c0b09]"
                  >
                    <div className="text-xs font-semibold text-[#faf7f3] mb-0.5">
                      {skill.name}
                    </div>
                    <div className="text-[11px] text-[#8d8780] font-sans leading-tight">
                      {skill.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
