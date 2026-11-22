"use client";

import React, { useState } from "react";
import { Terminal, Github, Linkedin, ExternalLink, Menu, X, MapPin, GraduationCap } from "lucide-react";
import { USER_PROFILE } from "@/data/projects";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#0a0906]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded border border-[#c8965a]/30 bg-[#181614] flex items-center justify-center text-[#c8965a] font-mono font-bold text-sm">
            Z
          </div>
          <div>
            <a href="#" className="font-mono text-sm tracking-wider text-[#faf7f3] hover:text-[#c8965a] transition-colors flex items-center gap-2">
              <span className="font-bold">{USER_PROFILE.displayName}</span>
              <span className="text-[#8d8780] font-normal text-xs">({USER_PROFILE.moniker})</span>
            </a>
            <div className="flex items-center gap-2 text-[11px] text-[#8d8780] font-mono">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#5a8f6e] animate-pulse"></span>
              <span>{USER_PROFILE.institution}, {USER_PROFILE.affiliation} &middot; {USER_PROFILE.location}</span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-wider text-[#c8c2bb]">
          <a href="#about" className="hover:text-[#faf7f3] transition-colors">
            Profile & Education
          </a>
          <a href="#projects" className="hover:text-[#faf7f3] transition-colors">
            Projects
          </a>
          <a href="#terminal" className="hover:text-[#faf7f3] transition-colors flex items-center gap-1.5 text-[#c8965a]">
            <Terminal className="w-3.5 h-3.5" />
            <span>IPC Terminal</span>
          </a>
          <a href="#systems" className="hover:text-[#faf7f3] transition-colors">
            Skills Matrix
          </a>
          <a href="#contact" className="hover:text-[#faf7f3] transition-colors">
            Contact
          </a>
        </nav>

        {/* External Social Links */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={USER_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/[0.1] bg-[#121110] text-[#c8c2bb] hover:text-[#faf7f3] hover:border-[#c8965a]/40 text-xs font-mono transition-all"
          >
            <Linkedin className="w-3.5 h-3.5 text-[#c8965a]" />
            <span>LinkedIn</span>
            <ExternalLink className="w-2.5 h-2.5 text-[#8d8780]" />
          </a>
          <a
            href={USER_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/[0.1] bg-[#121110] text-[#c8c2bb] hover:text-[#faf7f3] hover:border-white/20 text-xs font-mono transition-all"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded text-[#c8c2bb] hover:text-[#faf7f3] border border-white/[0.08]"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/[0.08] bg-[#121110] px-4 pt-3 pb-5 space-y-3 font-mono text-xs uppercase">
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-[#c8c2bb] hover:text-[#faf7f3]"
          >
            Profile & Education
          </a>
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-[#c8c2bb] hover:text-[#faf7f3]"
          >
            Projects
          </a>
          <a
            href="#terminal"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-[#c8965a] hover:text-[#faf7f3]"
          >
            IPC Terminal
          </a>
          <a
            href="#systems"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-[#c8c2bb] hover:text-[#faf7f3]"
          >
            Skills Matrix
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-[#c8c2bb] hover:text-[#faf7f3]"
          >
            Contact
          </a>
          <div className="pt-2 flex gap-3 border-t border-white/[0.08]">
            <a
              href={USER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 text-center border border-white/[0.1] rounded text-[#c8c2bb] flex items-center justify-center gap-1"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#c8965a]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={USER_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 text-center border border-white/[0.1] rounded text-[#c8c2bb] flex items-center justify-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
