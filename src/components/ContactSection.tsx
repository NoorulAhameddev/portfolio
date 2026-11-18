"use client";

import React, { useState } from "react";
import { Mail, Linkedin, Github, Copy, Check, Send, ExternalLink, Globe } from "lucide-react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", inquiry: "" });

  const emailAddress = "279773907+NoorulAhameddev@users.noreply.github.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.inquiry) return;
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 border-b border-white/[0.08] bg-[#0c0b09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-2 font-mono text-xs text-[#c8965a] uppercase tracking-widest mb-2">
            <Globe className="w-4 h-4" />
            <span>Direct Channel</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#faf7f3] font-mono uppercase tracking-tight">
            Initiate Contact
          </h2>
          <p className="mt-2 text-sm text-[#8d8780] font-mono">
            Available for technical architecture, AI systems advisory, founding engineering roles, and contracts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Channels Column */}
          <div className="lg:col-span-5 space-y-4">
            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/noorulahamedm/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-lg border border-white/[0.08] bg-[#121110] hover:border-[#c8965a]/50 hover:bg-[#161513] transition-all flex items-center justify-between group block"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded bg-[#181614] border border-white/[0.06] text-[#c8965a]">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-mono font-bold text-[#faf7f3] group-hover:text-[#c8965a] transition-colors">
                    LinkedIn Profile
                  </div>
                  <div className="text-xs font-mono text-[#8d8780]">
                    linkedin.com/in/noorulahamedm
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#8d8780] group-hover:text-[#faf7f3] transition-colors" />
            </a>

            {/* GitHub Card */}
            <a
              href="https://github.com/NoorulAhameddev"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-lg border border-white/[0.08] bg-[#121110] hover:border-white/20 hover:bg-[#161513] transition-all flex items-center justify-between group block"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded bg-[#181614] border border-white/[0.06] text-[#c8c2bb]">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-mono font-bold text-[#faf7f3] group-hover:text-[#c8965a] transition-colors">
                    GitHub Profile
                  </div>
                  <div className="text-xs font-mono text-[#8d8780]">
                    github.com/NoorulAhameddev
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#8d8780] group-hover:text-[#faf7f3] transition-colors" />
            </a>

            {/* Email Copy Card */}
            <div className="p-5 rounded-lg border border-white/[0.08] bg-[#121110] flex items-center justify-between">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2.5 rounded bg-[#181614] border border-white/[0.06] text-[#c8965a] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <div className="text-sm font-mono font-bold text-[#faf7f3]">
                    Email Address
                  </div>
                  <div className="text-xs font-mono text-[#8d8780] truncate">
                    {emailAddress}
                  </div>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="ml-2 px-3 py-1.5 rounded border border-white/[0.1] bg-[#181614] hover:bg-[#201e1a] text-xs font-mono text-[#c8c2bb] hover:text-[#faf7f3] transition-all flex items-center gap-1.5 shrink-0"
                title="Copy Email"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#5a8f6e]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* Timezone Status Card */}
            <div className="p-4 rounded-lg border border-white/[0.06] bg-[#0c0b09] font-mono text-xs text-[#8d8780]">
              <div className="flex items-center gap-2 text-[#faf7f3] mb-1">
                <span className="w-2 h-2 rounded-full bg-[#5a8f6e]"></span>
                <span className="font-semibold uppercase">Operational Timezone</span>
              </div>
              <p>Indian Standard Time (IST / UTC+5:30). High responsiveness across Americas and European working overlaps.</p>
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-lg border border-white/[0.08] bg-[#121110]">
              <h3 className="text-base font-bold font-mono text-[#faf7f3] uppercase tracking-wide mb-2">
                Send Direct Architectural Inquiry
              </h3>
              <p className="text-xs text-[#8d8780] font-sans mb-6">
                Deliver project parameters, architectural questions, or contract scopes directly.
              </p>

              {formSubmitted ? (
                <div className="p-6 rounded border border-[#5a8f6e]/30 bg-[#141d17] text-center space-y-2">
                  <Check className="w-8 h-8 text-[#5a8f6e] mx-auto" />
                  <div className="text-sm font-mono font-bold text-[#faf7f3]">
                    Inquiry Parameter Captured
                  </div>
                  <p className="text-xs font-mono text-[#c8c2bb]">
                    Thank you. For immediate response, connect directly on LinkedIn or via email.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: "", email: "", inquiry: "" });
                    }}
                    className="mt-4 px-4 py-1.5 rounded border border-white/[0.1] text-xs font-mono text-[#8d8780] hover:text-[#faf7f3]"
                  >
                    Reset Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                  <div>
                    <label className="block text-[#8d8780] uppercase tracking-wider mb-1.5">
                      Your Name / Organization
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Elena Rostova / Frontier Labs"
                      className="w-full px-3.5 py-2.5 rounded border border-white/[0.08] bg-[#0c0b09] text-[#faf7f3] placeholder-[#4f4a45] focus:outline-none focus:border-[#c8965a]/50"
                    />
                  </div>

                  <div>
                    <label className="block text-[#8d8780] uppercase tracking-wider mb-1.5">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. elena@frontierlabs.ai"
                      className="w-full px-3.5 py-2.5 rounded border border-white/[0.08] bg-[#0c0b09] text-[#faf7f3] placeholder-[#4f4a45] focus:outline-none focus:border-[#c8965a]/50"
                    />
                  </div>

                  <div>
                    <label className="block text-[#8d8780] uppercase tracking-wider mb-1.5">
                      Inquiry Scope / System Goals
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.inquiry}
                      onChange={(e) => setFormData({ ...formData, inquiry: e.target.value })}
                      placeholder="Detail technical scope: AI agent runtime, token compression proxy, DirectX automation, or full-stack Next.js architecture..."
                      className="w-full px-3.5 py-2.5 rounded border border-white/[0.08] bg-[#0c0b09] text-[#faf7f3] placeholder-[#4f4a45] focus:outline-none focus:border-[#c8965a]/50 leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded border border-[#c8965a] bg-[#c8965a] text-[#0a0906] font-bold text-xs uppercase tracking-wider hover:bg-[#d8a66a] transition-all flex items-center justify-center gap-2"
                  >
                    <span>Transmit Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

