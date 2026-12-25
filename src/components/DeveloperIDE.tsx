"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FileCode2,
  FileJson,
  FileText,
  FolderOpen,
  Terminal as TerminalIcon,
  ChevronRight,
  Palette,
  CornerDownLeft,
  Sparkles,
} from "lucide-react";
import { IDE_FILES, TERMINAL_COMMANDS, type IDEFile } from "@/data/portfolio";

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
}

function getFileIcon(language: IDEFile["language"]) {
  switch (language) {
    case "typescript":
      return <FileCode2 className="h-4 w-4 text-[#B8FF3B]" />;
    case "json":
      return <FileJson className="h-4 w-4 text-[#d7ff82]" />;
    case "css":
      return <Palette className="h-4 w-4 text-[#8be62e]" />;
    default:
      return <FileText className="h-4 w-4 text-[#aeb6a8]" />;
  }
}

function highlightLine(line: string, lang: IDEFile["language"]) {
  const trimmed = line.trim();
  if (trimmed.startsWith("//") || trimmed.startsWith("#")) {
    return <span className="text-[#6d7668] italic">{line}</span>;
  }

  if (lang === "json") {
    return line.split(/("[^"]*")/g).map((part, i) => {
      if (/^"[^"]*"$/.test(part)) {
        const isKey = line.trimStart().startsWith(part) && line.includes(":");
        return (
          <span key={i} className={isKey ? "text-[#B8FF3B]" : "text-[#d9f5a8]"}>
            {part}
          </span>
        );
      }
      return (
        <span key={i} className="text-[#9fa89a]">
          {part}
        </span>
      );
    });
  }

  const tokens = line.split(
    /("[^"]*"|\b(?:export|const|as|true|false|return|function|root)\b)/g
  );
  return tokens.map((tok, i) => {
    if (/^"[^"]*"$/.test(tok)) {
      return (
        <span key={i} className="text-[#d7ff82]">
          {tok}
        </span>
      );
    }
    if (/^(export|const|as|return|function)$/.test(tok)) {
      return (
        <span key={i} className="text-[#B8FF3B] font-medium">
          {tok}
        </span>
      );
    }
    if (/^(--[\w-]+)$/.test(tok)) {
      return (
        <span key={i} className="text-[#9fe866]">
          {tok}
        </span>
      );
    }
    return (
      <span key={i} className="text-[#e1e6dd]">
        {tok}
      </span>
    );
  });
}

const QUICK_COMMANDS = ["help", "about", "whoami", "skills", "projects", "contact", "github", "clear"];

export function DeveloperIDE() {
  const [activeFileId, setActiveFileId] = useState<string>(IDE_FILES[0].id);
  const [typedLength, setTypedLength] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: "whoami",
      lines: TERMINAL_COMMANDS.whoami,
    },
    {
      id: 2,
      command: "help",
      lines: [
        "Type a command below or click a quick chip.",
        "Supported: help, about, whoami, skills, projects, contact, github, clear",
      ],
    },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const activeFile = useMemo(
    () => IDE_FILES.find((f) => f.id === activeFileId) ?? IDE_FILES[0],
    [activeFileId]
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setTypedLength(activeFile.code.length);
      return;
    }

    setTypedLength(0);
    const total = activeFile.code.length;
    const step = Math.max(3, Math.ceil(total / 55));
    const timer = setInterval(() => {
      setTypedLength((prev) => {
        if (prev + step >= total) {
          clearInterval(timer);
          return total;
        }
        return prev + step;
      });
    }, 18);

    return () => clearInterval(timer);
  }, [activeFile]);

  const displayedLines = useMemo(() => {
    return activeFile.code.slice(0, typedLength).split("\n");
  }, [activeFile.code, typedLength]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      setInputValue("");
      return;
    }

    const lines =
      TERMINAL_COMMANDS[cmd] ?? [
        `command not found: ${cmd}`,
        "Type 'help' to see available commands.",
      ];

    setHistory((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), command: cmd, lines },
    ]);
    setInputValue("");

    requestAnimationFrame(() => {
      terminalEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    });
  };

  return (
    <section
      id="ide"
      className="relative overflow-hidden border-t border-white/6 bg-[#07080a] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#B8FF3B] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              01 // Developer Interface
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#f5f7f2] sm:text-5xl">
              Code. Explore. Execute.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9aa195] sm:text-base">
            A VS Code-inspired workspace displaying the developer profile as live
            code, paired with an interactive command terminal.
          </p>
        </motion.div>

        {/* IDE Window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="glass-panel overflow-hidden rounded-3xl shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)]"
        >
          {/* Window chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 bg-[#0b0d10]/90 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5f56]/80" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e]/80" />
              <span className="h-3 w-3 rounded-full bg-[#B8FF3B]/90" />
              <span className="ml-3 font-mono text-xs text-[#8c9387]">
                turanya — {activeFile.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setTypedLength(activeFile.code.length)}
              className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] tracking-wider text-[#aeb6a8] uppercase transition hover:border-[#B8FF3B]/50 hover:text-[#B8FF3B]"
            >
              Show Full File
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Sidebar Explorer */}
            <aside className="border-b border-white/8 bg-[#090a0d] p-4 lg:col-span-3 lg:border-r lg:border-b-0">
              <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#7c8378] uppercase">
                <FolderOpen className="h-3.5 w-3.5 text-[#B8FF3B]" />
                Explorer
              </div>
              <div className="flex flex-row gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
                {IDE_FILES.map((file) => {
                  const isActive = file.id === activeFile.id;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => setActiveFileId(file.id)}
                      className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-left font-mono text-xs transition ${
                        isActive
                          ? "border border-[#B8FF3B]/35 bg-[#B8FF3B]/10 text-[#f5f7f2]"
                          : "border border-transparent text-[#98a093] hover:bg-white/[0.04] hover:text-[#f5f7f2]"
                      }`}
                    >
                      {getFileIcon(file.language)}
                      <span>{file.name}</span>
                      {isActive && (
                        <ChevronRight className="ml-auto hidden h-3.5 w-3.5 text-[#B8FF3B] lg:block" />
                      )}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Editor + Terminal stack */}
            <div className="flex flex-col lg:col-span-9">
              {/* Open tab bar */}
              <div className="flex items-center gap-1 overflow-x-auto border-b border-white/8 bg-[#0c0e12] px-3 pt-2">
                {IDE_FILES.map((file) => {
                  const isActive = file.id === activeFile.id;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => setActiveFileId(file.id)}
                      className={`flex shrink-0 items-center gap-2 rounded-t-xl border-t border-r border-l px-3.5 py-2 font-mono text-xs transition ${
                        isActive
                          ? "border-t-[#B8FF3B] border-r-white/10 border-l-white/10 bg-[#101318] text-[#f5f7f2]"
                          : "border-transparent text-[#7f877b] hover:text-[#d5dbd0]"
                      }`}
                    >
                      {getFileIcon(file.language)}
                      {file.name}
                    </button>
                  );
                })}
              </div>

              {/* Code canvas */}
              <div className="min-h-[290px] overflow-x-auto bg-[#101318] p-4 font-mono text-xs leading-6 sm:p-6 sm:text-[13px] sm:leading-7">
                {displayedLines.map((line, idx) => (
                  <div key={idx} className="flex gap-4">
                    <span className="w-6 shrink-0 select-none text-right text-[#4e554a]">
                      {idx + 1}
                    </span>
                    <pre className="whitespace-pre">
                      {highlightLine(line, activeFile.language)}
                      {idx === displayedLines.length - 1 &&
                        typedLength < activeFile.code.length && (
                          <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-[#B8FF3B] align-middle" />
                        )}
                    </pre>
                  </div>
                ))}
              </div>

              {/* Interactive Terminal */}
              <div className="border-t border-white/10 bg-[#08090c]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/6 px-4 py-2.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#B8FF3B] uppercase">
                    <TerminalIcon className="h-3.5 w-3.5" />
                    Interactive Terminal
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_COMMANDS.map((cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => runCommand(cmd)}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#b4bbb0] transition hover:border-[#B8FF3B]/55 hover:text-[#B8FF3B]"
                      >
                        {cmd}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Output scroll area */}
                <div className="max-h-56 overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed sm:px-5">
                  {history.length === 0 ? (
                    <p className="text-[#6e756a]">
                      Terminal cleared. Type <span className="text-[#B8FF3B]">help</span> to list commands.
                    </p>
                  ) : (
                    history.map((entry) => (
                      <div key={entry.id} className="mb-3.5 last:mb-0">
                        <div className="flex items-center gap-2 text-[#f5f7f2]">
                          <span className="text-[#B8FF3B]">guest@turanya</span>
                          <span className="text-[#6e756a]">&gt;</span>
                          <span>{entry.command}</span>
                        </div>
                        <div className="mt-1 space-y-0.5 pl-4 text-[#aeb5a9]">
                          {entry.lines.map((l, i) => (
                            <p key={i} className="whitespace-pre-wrap break-words">
                              {l}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                  <div ref={terminalEndRef} />
                </div>

                {/* Command input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runCommand(inputValue);
                  }}
                  className="flex items-center gap-2.5 border-t border-white/6 px-4 py-3 sm:px-5"
                >
                  <span className="shrink-0 font-mono text-xs text-[#B8FF3B]">❯</span>
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Type a command (help, about, whoami, skills, projects, contact, github, clear)..."
                    aria-label="Terminal command input"
                    className="w-full bg-transparent font-mono text-xs text-[#f5f7f2] placeholder-[#5e655a] focus:outline-none sm:text-[13px]"
                  />
                  <button
                    type="submit"
                    aria-label="Run command"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#B8FF3B]/40 bg-[#B8FF3B]/10 px-2.5 py-1 font-mono text-[10px] text-[#B8FF3B] transition hover:bg-[#B8FF3B] hover:text-[#050506]"
                  >
                    Run
                    <CornerDownLeft className="h-3 w-3" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
