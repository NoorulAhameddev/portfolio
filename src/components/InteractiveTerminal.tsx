"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, Play, RotateCcw, Check, Copy } from "lucide-react";
import { USER_PROFILE } from "@/data/projects";

interface LogEntry {
  command?: string;
  output: string;
  type?: "info" | "success" | "warning" | "accent";
}

const PRESET_COMMANDS = [
  { label: "Token Filter (Gateway)", cmd: "ping gateway" },
  { label: "Task Queue (GravityClaw)", cmd: "inspect gravityclaw" },
  { label: "Desktop Bridge (Proxima)", cmd: "inspect proxima" },
  { label: "Screen Capture (DirectX)", cmd: "inspect directx" },
  { label: "Test Summary", cmd: "verify tests" },
  { label: "About Me", cmd: "cat bio" }
];

export function InteractiveTerminal() {
  const [inputVal, setInputVal] = useState("");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<LogEntry[]>([
    {
      output: "Project CLI Inspector v1.0",
      type: "accent"
    },
    {
      output: "Click any button below or type 'help' to run simulated project checks.",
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
          output: `Available commands:
  - ping gateway        : Test token reduction proxy
  - inspect gravityclaw : Check SQLite task queue and memory state
  - inspect proxima     : Check desktop WebSocket server bridge
  - inspect directx     : Check DirectX screen capture latency
  - verify tests        : View test suite pass counts
  - cat bio             : View profile information
  - clear               : Clear terminal output`,
          type: "info"
        });
        break;

      case "ping gateway":
        newHistory.push({
          output: `[free-ai-gateway :4097] Testing token reduction filter:
  Input: 3,420 prompt tokens -> Filtered to 1,984 tokens (42.0% reduction)
  Upstream: Local daemon / cloud fallback active
  Response Time: 11.4ms`,
          type: "success"
        });
        break;

      case "inspect gravityclaw":
        newHistory.push({
          output: `[GravityClaw] Task Queue & Memory:
  - Queue: SQLite atomic transaction queue
  - Session Token: Monotonic fencing token #8194 active
  - Context Retrieval: Multi-factor scoring function active
  - Unit Tests: 1,286 tests passed across 85 suites`,
          type: "success"
        });
        break;

      case "inspect proxima":
        newHistory.push({
          output: `[Proxima] Desktop Bridge:
  - Server: ws://127.0.0.1:5005/ws
  - Child Process: Managed process lifecycle with exit handlers
  - Clients: JavaScript and Python SDKs connected
  - Tests: 17 integration suites passed (691 tests)`,
          type: "success"
        });
        break;

      case "inspect directx":
        newHistory.push({
          output: `[DirectX Automation]
  - Screen Capture: Direct3D 11 Desktop Duplication API
  - Frame Latency: 3.8ms average
  - Input: Win32 SendInput calls
  - Interface: PyQt6 HUD overlay`,
          type: "success"
        });
        break;

      case "verify tests":
        newHistory.push({
          output: `Project Test Status:
  - GravityClaw : 85 suites, 1,286 tests (Pass)
  - Proxima     : 17 suites, 691 tests (Pass)
  - Aegis-Ai    : 27 suites, 406 tests (Pass)
  - eustace     : 21 suites, 340 tests (Pass)
  Total: 2,723 tests passed across repositories`,
          type: "success"
        });
        break;

      case "cat bio":
        newHistory.push({
          output: `${USER_PROFILE.fullName} (${USER_PROFILE.moniker})
Headline: ${USER_PROFILE.headline}
Education: ${USER_PROFILE.degree}, ${USER_PROFILE.institution}, ${USER_PROFILE.affiliation} (${USER_PROFILE.graduationYear})
Email: ${USER_PROFILE.email}
Location: ${USER_PROFILE.location}
GitHub: ${USER_PROFILE.githubUrl}
LinkedIn: ${USER_PROFILE.linkedinUrl}`,
          type: "accent"
        });
        break;

      case "clear":
        setHistory([]);
        setInputVal("");
        return;

      default:
        newHistory.push({
          output: `Command not recognized: '${cmd}'. Type 'help' for available commands.`,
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
    <section id="terminal" className="py-16 border-b border-white/[0.08] bg-[#0c0b09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#faf7f3] font-mono uppercase tracking-tight">
            Terminal Demos
          </h2>
          <p className="mt-1 text-sm text-[#8d8780] font-mono">
            Simulated CLI checks for project components.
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
              <span className="ml-2 text-[11px] text-[#8d8780]">demo-terminal</span>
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
          <div className="p-4 sm:p-6 min-h-[300px] max-h-[460px] overflow-y-auto space-y-4">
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
              Run
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
