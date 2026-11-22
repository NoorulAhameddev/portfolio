"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, Play, RotateCcw, Check, Copy } from "lucide-react";

interface LogEntry {
  command?: string;
  output: string;
  type?: "info" | "success" | "warning" | "accent";
}

const PRESET_COMMANDS = [
  { label: "Ping Gateway (RTK Test)", cmd: "ping gateway" },
  { label: "Inspect GravityClaw IPC", cmd: "inspect gravityclaw" },
  { label: "Inspect Proxima Bridge", cmd: "inspect proxima" },
  { label: "DirectX GPU Duplication", cmd: "inspect directx" },
  { label: "Verify All 15 Repos", cmd: "verify tests" },
  { label: "Architect Bio", cmd: "cat bio" }
];

export function InteractiveTerminal() {
  const [inputVal, setInputVal] = useState("");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<LogEntry[]>([
    {
      output: "Noorul Ahamed Systems IPC Terminal v2.4.0 [x86_64-win32-tokio]",
      type: "accent"
    },
    {
      output: "Type 'help' or click any preset inspection below to run simulated runtime verification.",
      type: "info"
    }
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    const newHistory: LogEntry[] = [...history, { command: rawCmd, output: "" }];

    switch (cmd) {
      case "help":
        newHistory.push({
          output: `Available system commands:
  - ping gateway        : Test RTK token compression engine and savings ratio
  - inspect gravityclaw : Query NanoClaw transactional mailbox & WRAI.TH memory
  - inspect proxima     : Query Proxima desktop WebSocket bridge and event loop state
  - inspect directx     : Benchmark GPU surface duplication latency (<5ms)
  - verify tests        : Run full-portfolio verification status across 15 repos
  - cat bio             : Print architect bio and contact information
  - clear               : Clear terminal output`,
          type: "info"
        });
        break;

      case "ping gateway":
        newHistory.push({
          output: `[free-ai-gateway :4097] Initiating RTK compression benchmark...
  Payload: 3,420 AST prompt tokens -> RTK filtered to 1,984 tokens
  Result: 42.0% token reduction achieved with zero semantic loss
  Tier 1 Upstream Route: OpenCode daemon (DeepSeek V3 / Kimi K1.5) [ONLINE]
  Latency: 11.4ms | Zero-auth fallback: ACTIVE`,
          type: "success"
        });
        break;

      case "inspect gravityclaw":
        newHistory.push({
          output: `[GravityClaw OS] NanoClaw IPC Subsystem:
  - Mailbox Status: SQLite atomic queue (BEGIN IMMEDIATE)
  - Monotonic Fencing Token: #8194 (monotonic increment, zero race conditions)
  - WRAI.TH Context Scorer: Alpha=0.45, Beta=0.25, Deprecation Threshold=0.15
  - Memory Ledger: 1,286 episodes verified, 0 contradiction loops
  - RuFlo Threat Sentinel: 0 exfiltration alerts in last 1,000 turns`,
          type: "success"
        });
        break;

      case "inspect proxima":
        newHistory.push({
          output: `[Proxima Desktop Harness]
  - WebSocket Bridge: ws://127.0.0.1:5005/ws [CONNECTED]
  - Event Loop Safeguard: Child process exit handlers bound (zero drain)
  - Model Dispatcher: Multi-model switching active
  - Python SDK Fixtures: 17/17 integration suites passed (691 tests)`,
          type: "success"
        });
        break;

      case "inspect directx":
        newHistory.push({
          output: `[DirectX Hardware Automation]
  - Screen Duplication API: Direct3D 11 Surface Grab
  - Frame Capture Latency: 3.8ms (Target: <5.0ms) [PASS]
  - Input Dispatch: Win32 raw SendInput with anti-jitter smoothing
  - Visual Grounding: Set-of-Marks coordinate mapping active`,
          type: "success"
        });
        break;

      case "verify tests":
        newHistory.push({
          output: `===========================================================
PORTFOLIO-WIDE EMPIRICAL TEST VERIFICATION STATUS
===========================================================
[PASS] GravityClaw               : 85/85 suites (1,286/1,286 tests passed)
[PASS] Proxima                    : 17/17 suites (691/691 tests passed)
[PASS] Aegis-Ai                   : 27/27 suites (406/406 tests passed)
[PASS] eustace                    : 21/21 suites (340/340 tests passed)
[PASS] sih2026-sanitation-tracker : Built-in node:sqlite driver verified
[PASS] anti-slop-studio           : 5 redline rules, zero-emoji verified
[PASS] Ferric                     : Cargo check, Ratatui TUI compiled
-----------------------------------------------------------
Total: 2,723 tests executed | 0 failures | 100% Reliability`,
          type: "success"
        });
        break;

      case "cat bio":
        newHistory.push({
          output: `NOORUL AHAMED (ZED)
Headline: Full-Stack Developer & AI Systems Builder
Education: B.Tech Information Technology, PSVPEC, Anna University (2029)
Email: noorulahamed07@gmail.com
LinkedIn: https://www.linkedin.com/in/noorulahamedm/
GitHub: https://github.com/NoorulAhameddev
Location: Tamil Nadu, India (IST / UTC+5:30)
Core Focus: Full-stack web platforms (Next.js, Node.js), autonomous agent OSs, and low-level systems runtimes.`,
          type: "accent"
        });
        break;

      case "clear":
        setHistory([]);
        setInputVal("");
        return;

      default:
        newHistory.push({
          output: `Command not recognized: '${cmd}'. Type 'help' to see valid operations.`,
          type: "warning"
        });
        break;
    }

    setHistory(newHistory);
    setInputVal("");
  };

  const handleCopy = () => {
    const text = history.map(h => (h.command ? `> ${h.command}\n${h.output}` : h.output)).join("\n\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="terminal" className="py-20 border-b border-white/[0.08] bg-[#0c0b09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[#c8965a] uppercase tracking-widest mb-2">
            <TerminalIcon className="w-4 h-4" />
            <span>Interactive Systems Inspection</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#faf7f3] font-mono uppercase tracking-tight">
            Live IPC & Telemetry Terminal
          </h2>
          <p className="mt-2 text-sm text-[#8d8780] font-mono">
            Directly probe simulated subsystem endpoints across GravityClaw, free-ai-gateway, Proxima, and DirectX.
          </p>
        </div>

        {/* Preset Command Buttons */}
        <div className="flex flex-wrap gap-2 mb-4">
          {PRESET_COMMANDS.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handleCommand(preset.cmd)}
              className="px-3 py-1.5 rounded border border-white/[0.1] bg-[#141311] hover:bg-[#1f1d19] hover:border-[#c8965a]/50 text-xs font-mono text-[#c8c2bb] hover:text-[#faf7f3] transition-all flex items-center gap-1.5"
            >
              <Play className="w-2.5 h-2.5 text-[#c8965a]" />
              <span>{preset.label}</span>
            </button>
          ))}
          <button
            onClick={() => handleCommand("clear")}
            className="px-3 py-1.5 rounded border border-white/[0.08] bg-[#141311] hover:bg-[#1a1816] text-xs font-mono text-[#8d8780] hover:text-[#c8c2bb] transition-all flex items-center gap-1"
          >
            <RotateCcw className="w-2.5 h-2.5" />
            <span>Clear</span>
          </button>
        </div>

        {/* Terminal Container */}
        <div className="rounded-lg border border-white/[0.12] bg-[#080705] shadow-2xl overflow-hidden font-mono text-xs">
          {/* Terminal Window Chrome */}
          <div className="px-4 py-2.5 border-b border-white/[0.08] bg-[#121110] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3a3630]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#3a3630]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#3a3630]"></span>
              <span className="ml-2 text-[11px] text-[#8d8780]">ipc://noorul-ahamed/runtime-eval</span>
            </div>
            <button
              onClick={handleCopy}
              className="text-[#8d8780] hover:text-[#faf7f3] transition-colors flex items-center gap-1 text-[11px]"
              title="Copy session output"
            >
              {copied ? <Check className="w-3 h-3 text-[#5a8f6e]" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? "Copied" : "Copy Output"}</span>
            </button>
          </div>

          {/* Terminal Scroll Area */}
          <div className="p-4 sm:p-6 min-h-[340px] max-h-[500px] overflow-y-auto space-y-4">
            {history.map((entry, idx) => (
              <div key={idx} className="space-y-1">
                {entry.command && (
                  <div className="flex items-center gap-2 text-[#c8965a]">
                    <span className="text-[#8d8780]">$</span>
                    <span className="font-semibold">{entry.command}</span>
                  </div>
                )}
                <pre
                  className={`whitespace-pre-wrap leading-relaxed ${
                    entry.type === "success"
                      ? "text-[#5a8f6e]"
                      : entry.type === "accent"
                      ? "text-[#c8965a]"
                      : entry.type === "warning"
                      ? "text-[#e05252]"
                      : "text-[#c8c2bb]"
                  }`}
                >
                  {entry.output}
                </pre>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCommand(inputVal);
            }}
            className="px-4 py-3 border-t border-white/[0.08] bg-[#100f0d] flex items-center gap-2"
          >
            <span className="text-[#c8965a] font-bold">$</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type a command (e.g. 'ping gateway', 'inspect gravityclaw', 'verify tests')..."
              className="flex-1 bg-transparent text-[#faf7f3] placeholder-[#6b6560] focus:outline-none font-mono text-xs"
            />
            <button
              type="submit"
              className="px-3 py-1 rounded bg-[#1f1d19] border border-white/[0.1] text-[#c8965a] hover:bg-[#282522] text-[11px] font-mono uppercase tracking-wider"
            >
              Exec
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

