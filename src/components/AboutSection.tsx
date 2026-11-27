"use client";

import React from "react";
import { GraduationCap, Award, Code2 } from "lucide-react";
import { USER_PROFILE } from "@/data/projects";

export function AboutSection() {
  return (
    <section id="about" className="py-16 border-b border-white/[0.08] bg-[#0c0b09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#faf7f3] font-mono uppercase tracking-tight">
            Education & Background
          </h2>
          <p className="mt-1 text-sm text-[#8d8780] font-mono">
            Academic foundation and technical interests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Education Card */}
          <div className="rounded-lg border border-white/[0.08] bg-[#121110] p-6 flex flex-col justify-between">
            <div>
              <div className="p-2.5 rounded border border-white/[0.06] bg-[#181614] text-[#c8965a] inline-block mb-4">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-mono text-[#faf7f3] mb-1">
                Formal Education
              </h3>
              <div className="text-xs font-mono text-[#c8965a] mb-3">
                {USER_PROFILE.degree}
              </div>
              <p className="text-xs text-[#c8c2bb] font-sans leading-relaxed mb-4">
                Currently pursuing a Bachelor of Technology in Information Technology at <strong className="text-[#faf7f3]">{USER_PROFILE.institution}</strong> (affiliated with <strong className="text-[#faf7f3]">{USER_PROFILE.affiliation}</strong>).
                Core coursework covers data structures, algorithms, computer organization, and discrete mathematics.
              </p>
            </div>
            <div className="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-[#8d8780] flex items-center justify-between">
              <span>Class of {USER_PROFILE.graduationYear}</span>
              <span className="text-[#5a8f6e]">Undergraduate</span>
            </div>
          </div>

          {/* Hackathon Project Card */}
          <div className="rounded-lg border border-white/[0.08] bg-[#121110] p-6 flex flex-col justify-between">
            <div>
              <div className="p-2.5 rounded border border-white/[0.06] bg-[#181614] text-[#c8965a] inline-block mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-mono text-[#faf7f3] mb-1">
                Hackathon Projects
              </h3>
              <div className="text-xs font-mono text-[#c8965a] mb-3">
                Smart India Hackathon (SIH)
              </div>
              <p className="text-xs text-[#c8c2bb] font-sans leading-relaxed mb-4">
                Built the <strong className="text-[#faf7f3]">Sanitation Tracker</strong> prototype for civic waste management.
                Used Node.js with the native <code className="text-[#c8965a]">node:sqlite</code> module to eliminate external compilation dependencies.
              </p>
            </div>
            <div className="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-[#8d8780] flex items-center justify-between">
              <span>Track: Civic Tools</span>
              <span className="text-[#c8965a]">Prototype</span>
            </div>
          </div>

          {/* Technical Interests Card */}
          <div className="rounded-lg border border-white/[0.08] bg-[#121110] p-6 flex flex-col justify-between">
            <div>
              <div className="p-2.5 rounded border border-white/[0.06] bg-[#181614] text-[#c8965a] inline-block mb-4">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-mono text-[#faf7f3] mb-1">
                Technical Focus
              </h3>
              <div className="text-xs font-mono text-[#c8965a] mb-3">
                Full-Stack & Systems
              </div>
              <p className="text-xs text-[#c8c2bb] font-sans leading-relaxed mb-4">
                Interested in building complete web applications and developer tools.
                Focused on TypeScript, Next.js, Node.js backend services, and exploring systems programming with Rust.
              </p>
            </div>
            <div className="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-[#8d8780] flex items-center justify-between">
              <span>Focus: Web & Tooling</span>
              <span className="text-[#5a8f6e]">Active</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
