"use client";

import React, { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { InteractiveTerminal } from "@/components/InteractiveTerminal";
import { ProjectCard } from "@/components/ProjectCard";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { SystemsMatrix } from "@/components/SystemsMatrix";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { PROJECTS, Project } from "@/data/projects";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    "All",
    "Full-Stack Web",
    "Systems & Runtimes",
    "Developer Tools"
  ];

  const filteredProjects = selectedCategory === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <main className="min-h-screen bg-[#0a0906] text-[#faf7f3] selection:bg-[#c8965a]/30 selection:text-[#faf7f3]">
      <Header />
      
      <Hero />

      <AboutSection />

      <InteractiveTerminal />

      {/* Featured Projects Section */}
      <section id="projects" className="py-16 border-b border-white/[0.08] bg-[#0a0906]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#faf7f3] font-mono uppercase tracking-tight">
                Featured Projects
              </h2>
              <p className="mt-1 text-sm text-[#8d8780] font-mono">
                Web applications, developer tools, and systems projects.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 p-1 rounded-lg border border-white/[0.08] bg-[#121110]">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                    selectedCategory === cat
                      ? "bg-[#c8965a] text-[#0a0906] font-semibold"
                      : "text-[#8d8780] hover:text-[#faf7f3]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={(p) => setActiveModalProject(p)}
              />
            ))}
          </div>
        </div>
      </section>

      <SystemsMatrix />

      <ContactSection />

      <Footer />

      {/* Case Study Modal */}
      <CaseStudyModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </main>
  );
}
