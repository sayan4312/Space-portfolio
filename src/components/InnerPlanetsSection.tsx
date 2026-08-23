import {
  Atom,
  Binary,
  Box,
  Boxes,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Leaf,
  Send,
  Server,
  Table,
  Terminal,
  Wrench,
  Zap,
} from "lucide-react";

export default function InnerPlanetsSection() {
  return (
    <section id="skills" className="min-h-screen py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto w-full flex flex-col justify-center relative z-10">
      {/* Header Tag */}
      <div className="flex flex-col items-start mb-10 sm:mb-12">
        <div className="flex items-center gap-2 text-orange-400 text-xs md:text-sm mb-4 bg-black/70 backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-orange-500/30 shadow-lg">
          <Terminal size={16} className="text-orange-400 shrink-0" />
          <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px]">Core Capabilities & Resume Skills</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-medium leading-[1.1] text-white">
          Technical Arsenal &<br />
          <span className="text-zinc-400">Core CS Stack</span>
        </h2>
      </div>

      {/* Grid of Core Resume Skill Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
        {/* Languages */}
        <div className="relative group h-full flex flex-col">
          <div className="relative bg-black/70 backdrop-blur-xl border border-zinc-800/80 rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 flex flex-col justify-between h-full hover:border-zinc-700 hover:-translate-y-1 transition-all duration-300 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
              <Cpu size={22} />
            </div>
            <div className="mt-6">
              <div className="text-[10px] sm:text-[11px] font-mono text-orange-400 uppercase tracking-wider mb-2">Programming Languages</div>
              <h3 className="text-white font-semibold text-lg mb-3">Core Languages</h3>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="bg-zinc-900/50 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800/60 flex items-center gap-1.5 cursor-default">
                  <Coffee size={14} className="text-orange-400 shrink-0" />
                  Java
                </span>
                <span className="bg-zinc-900/50 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800/60 flex items-center gap-1.5 cursor-default">
                  <Code2 size={14} className="text-orange-400 shrink-0" />
                  C
                </span>
                <span className="bg-zinc-900/50 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800/60 flex items-center gap-1.5 cursor-default">
                  <Terminal size={14} className="text-orange-400 shrink-0" />
                  Python
                </span>
                <span className="bg-zinc-900/50 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800/60 flex items-center gap-1.5 cursor-default">
                  <FileCode size={14} className="text-orange-400 shrink-0" />
                  JavaScript
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Web Engineering */}
        <div className="relative group h-full flex flex-col">
          <div className="relative bg-black/70 backdrop-blur-xl border border-zinc-800/80 rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 flex flex-col justify-between h-full hover:border-zinc-700 hover:-translate-y-1 transition-all duration-300 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <Server size={22} />
            </div>
            <div className="mt-6">
              <div className="text-[10px] sm:text-[11px] font-mono text-blue-400 uppercase tracking-wider mb-2">Web & Frameworks</div>
              <h3 className="text-white font-semibold text-lg mb-3">Frontend & Backend</h3>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <Atom size={14} className="text-blue-400 shrink-0" />
                  React.js
                </span>
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <Server size={14} className="text-blue-400 shrink-0" />
                  Node.js
                </span>
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <Zap size={14} className="text-blue-400 shrink-0" />
                  Express.js
                </span>
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <Globe size={14} className="text-blue-400 shrink-0" />
                  REST APIs
                </span>
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <Leaf size={14} className="text-blue-400 shrink-0" />
                  Spring Boot
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Databases */}
        <div className="relative group h-full flex flex-col">
          <div className="relative bg-black/70 backdrop-blur-xl border border-zinc-800/80 rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 flex flex-col justify-between h-full hover:border-zinc-700 hover:-translate-y-1 transition-all duration-300 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Database size={22} />
            </div>
            <div className="mt-6">
              <div className="text-[10px] sm:text-[11px] font-mono text-emerald-400 uppercase tracking-wider mb-2">Data Persistence</div>
              <h3 className="text-white font-semibold text-lg mb-3">Databases</h3>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <Database size={14} className="text-emerald-400 shrink-0" />
                  MongoDB
                </span>
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <HardDrive size={14} className="text-emerald-400 shrink-0" />
                  MySQL
                </span>
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <Boxes size={14} className="text-emerald-400 shrink-0" />
                  Oracle DB
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Developer Tools & Core CS */}
        <div className="relative group h-full flex flex-col">
          <div className="relative bg-black/70 backdrop-blur-xl border border-zinc-800/80 rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 flex flex-col justify-between h-full hover:border-zinc-700 hover:-translate-y-1 transition-all duration-300 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Wrench size={22} />
            </div>
            <div className="mt-6">
              <div className="text-[10px] sm:text-[11px] font-mono text-amber-400 uppercase tracking-wider mb-2">Core CS & Tools</div>
              <h3 className="text-white font-semibold text-lg mb-3">CS Fundamentals</h3>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <GitBranch size={14} className="text-amber-400 shrink-0" />
                  Git
                </span>
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <Send size={14} className="text-amber-400 shrink-0" />
                  Postman
                </span>
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <Box size={14} className="text-amber-400 shrink-0" />
                  OOP
                </span>
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <Binary size={14} className="text-amber-400 shrink-0" />
                  DSA
                </span>
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <Cpu size={14} className="text-amber-400 shrink-0" />
                  OS
                </span>
                <span className="bg-zinc-900/90 text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-1.5 cursor-default">
                  <Table size={14} className="text-amber-400 shrink-0" />
                  DBMS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
