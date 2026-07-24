import { ExternalLink, Link2, Layers, Github, Radio, CheckCircle2, Briefcase, ArrowRight } from "lucide-react";

export default function ImpactSection() {
  return (
    <section id="work" className="min-h-screen py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto w-full flex flex-col justify-center relative z-10">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
        <div className="flex items-center gap-2 text-orange-400 text-xs md:text-sm mb-4 sm:mb-6 bg-black/70 backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-orange-500/30">
          <Radio size={16} className="text-orange-400 animate-pulse shrink-0" />
          <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px]">Work Experience & Projects</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-medium leading-[1.1] text-white mb-3 sm:mb-4">
          Build With Purpose.<br />
          <span className="text-zinc-400">Scale With Impact.</span>
        </h2>
        <p className="text-zinc-400 text-sm sm:text-lg max-w-xl leading-relaxed">
          From building scalable RESTful APIs to architecting end-to-end full-stack platforms.
        </p>
      </div>

      {/* Grid of Work Experience & Projects */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 - Experience: Unified Mentor */}
        <div className="rounded-[28px] sm:rounded-[32px] bg-black/60 backdrop-blur-xl border border-zinc-800/80 p-6 sm:p-8 flex flex-col justify-between min-h-[320px] sm:min-h-[340px] shadow-2xl group hover:border-orange-500/40 transition-all">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                <Briefcase size={20} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <span className="text-[10px] font-mono font-semibold px-2.5 sm:px-3 py-1 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">
                Jun 2025 – Sep 2025
              </span>
            </div>

            <div className="text-orange-400 text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-1">Work Experience</div>
            <h3 className="text-white font-medium text-lg sm:text-xl mb-1">Unified Mentor Pvt. Ltd</h3>
            <div className="text-xs text-zinc-400 mb-4">Full Stack Developer Intern (Remote)</div>

            <ul className="flex flex-col gap-2 text-xs text-zinc-300 leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-orange-400 shrink-0 mt-0.5" />
                <span>Designed & implemented RESTful APIs using Node.js & Express.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-orange-400 shrink-0 mt-0.5" />
                <span>Optimized MongoDB queries with indexing & aggregation pipelines.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-orange-400 shrink-0 mt-0.5" />
                <span>Implemented JWT auth & role-based access control in Agile sprints.</span>
              </li>
            </ul>
          </div>

          <div className="flex gap-2 mt-6 flex-wrap">
            <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700">Node.js</span>
            <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700">Express</span>
            <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700">MongoDB</span>
            <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700">React</span>
          </div>
        </div>

        {/* Card 2 - Project 01: Campusnix */}
        <div className="rounded-[28px] sm:rounded-[32px] bg-black/60 backdrop-blur-xl border border-zinc-800/80 p-6 sm:p-8 flex flex-col justify-between min-h-[320px] sm:min-h-[340px] shadow-2xl group hover:border-orange-500/40 transition-all">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Layers size={20} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <div className="flex items-center gap-2">
                <a href="https://campusnix.vercel.app/" target="_blank" rel="noreferrer" title="Live Demo - Campusnix" className="w-9 h-9 rounded-full bg-zinc-800/80 flex items-center justify-center text-zinc-400 hover:text-orange-400 hover:bg-zinc-700 transition-all">
                  <ExternalLink size={16} />
                </a>
                <a href="https://github.com/sayan4312/Campusnix" target="_blank" rel="noreferrer" title="View Campusnix on GitHub" className="w-9 h-9 rounded-full bg-zinc-800/80 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-700 transition-all">
                  <Github size={16} />
                </a>
              </div>
            </div>

            <div className="text-blue-400 text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-1">Featured Project 01</div>
            <h3 className="text-white font-medium text-lg sm:text-xl mb-2">Campusnix</h3>
            <div className="text-xs text-zinc-400 mb-3">Campus Placement Portal</div>

            <p className="text-zinc-300 text-xs leading-relaxed mb-3">
              Centralized campus recruitment portal for Students, TPOs & Admins with eligibility filtering, drive registration, resume submissions, and tracking.
            </p>
          </div>

          <div className="flex gap-2 mt-6 flex-wrap">
            <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700">React</span>
            <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700">Node.js</span>
            <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700">MongoDB</span>
            <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700">JWT</span>
          </div>
        </div>

        {/* Card 3 - Project 02: AgentForge */}
        <div className="rounded-[28px] sm:rounded-[32px] bg-black/60 backdrop-blur-xl border border-zinc-800/80 p-6 sm:p-8 flex flex-col justify-between min-h-[320px] sm:min-h-[340px] shadow-2xl group hover:border-orange-500/40 transition-all">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Link2 size={20} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <div className="flex items-center gap-2">
                <a href="https://agent-forge-studio.vercel.app/" target="_blank" rel="noreferrer" title="Live Demo - AgentForge" className="w-9 h-9 rounded-full bg-zinc-800/80 flex items-center justify-center text-zinc-400 hover:text-orange-400 hover:bg-zinc-700 transition-all">
                  <ExternalLink size={16} />
                </a>
                <a href="https://github.com/sayan4312/AgentForge" target="_blank" rel="noreferrer" title="View AgentForge on GitHub" className="w-9 h-9 rounded-full bg-zinc-800/80 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-700 transition-all">
                  <Github size={16} />
                </a>
              </div>
            </div>

            <div className="text-emerald-400 text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-1">Featured Project 02</div>
            <h3 className="text-white font-medium text-lg sm:text-xl mb-2">AgentForge</h3>
            <div className="text-xs text-zinc-400 mb-3">Autonomous Meta-Engineering Platform</div>

            <p className="text-zinc-300 text-xs leading-relaxed mb-3">
              Meta-engineering platform built on Google’s AI stack (Gemini 2.0 Flash, Google ADK, FastMCP, ChromaDB) that turns natural language prompts into production-ready AI agents via an autonomous 4-stage pipeline.
            </p>
          </div>

          <div className="flex gap-2 mt-6 flex-wrap">
            <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700">Gemini 2.0</span>
            <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700">Python</span>
            <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700">FastMCP</span>
            <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-700">ChromaDB</span>
          </div>
        </div>
      </div>

      {/* More Projects on GitHub CTA Button */}
      <div className="mt-10 sm:mt-12 flex justify-center">
        <a
          href="https://github.com/sayan4312"
          target="_blank"
          rel="noreferrer"
          className="w-full sm:w-auto bg-black/70 hover:bg-zinc-900 text-white border border-zinc-700/80 hover:border-orange-500/50 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-semibold transition-all shadow-2xl flex items-center justify-center gap-3 group backdrop-blur-xl"
        >
          <Github size={18} className="text-orange-400 group-hover:scale-110 transition-transform shrink-0" />
          <span>More Projects on GitHub</span>
          <ArrowRight size={16} className="text-zinc-400 group-hover:translate-x-1 group-hover:text-white transition-all shrink-0" />
        </a>
      </div>
    </section>
  );
}
