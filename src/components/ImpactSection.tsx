import { ExternalLink, Link2, Layers, Github, CheckCircle2, Briefcase, ArrowRight, FolderCode, Atom } from "lucide-react";

export default function ImpactSection() {
  return (
    <section id="work" className="min-h-screen py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto w-full flex flex-col justify-center relative z-10 gap-16 sm:gap-24">
      {/* ------------------- SECTION 1: WORK EXPERIENCE ------------------- */}
      <div>
        {/* Work Experience Header - Left Aligned */}
        <div className="flex flex-col items-start mb-8 sm:mb-12">
          <div className="flex items-center gap-2 text-orange-400 text-xs md:text-sm mb-3 sm:mb-4 bg-black/70 backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-orange-500/30 shadow-lg">
            <Briefcase size={16} className="text-orange-400 shrink-0" />
            <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px]">Work Experience</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-medium leading-[1.1] text-white tracking-tight">
            Professional Journey &<br />
            <span className="text-orange-400 italic font-serif">Industry Internship</span>
          </h2>
        </div>

        {/* Experience Card - Unified Mentor (Modern 2-Column Layout) */}
        <div className="w-full rounded-[24px] sm:rounded-[36px] bg-black/70 backdrop-blur-xl border border-zinc-800/80 p-5 sm:p-9 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-zinc-700">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
            {/* Left Column: Company Info, Role, Duration, Tech Stack */}
            <div className="md:col-span-5 lg:col-span-4 flex flex-col gap-6 md:border-r md:border-zinc-800/80 md:pr-8">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                  <Briefcase size={22} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight tracking-tight">Unified Mentor</h3>
                  <div className="text-xs text-orange-400 font-medium mt-0.5">Pvt. Ltd</div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="text-sm font-semibold text-white">Full Stack Developer Intern</div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono font-medium px-3 py-1 rounded-full bg-zinc-900 text-zinc-300 border border-zinc-800">
                    Jun 2025 – Sep 2025
                  </span>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-zinc-900/80 text-zinc-400 border border-zinc-800">
                    Remote
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-zinc-800/60">
                <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-medium mb-3">Technologies Used</div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-zinc-900/90 text-zinc-300 text-xs font-medium border border-zinc-800">Node.js</span>
                  <span className="px-2.5 py-1 rounded-lg bg-zinc-900/90 text-zinc-300 text-xs font-medium border border-zinc-800">Express.js</span>
                  <span className="px-2.5 py-1 rounded-lg bg-zinc-900/90 text-zinc-300 text-xs font-medium border border-zinc-800">MongoDB</span>
                  <span className="px-2.5 py-1 rounded-lg bg-zinc-900/90 text-zinc-300 text-xs font-medium border border-zinc-800">React.js</span>
                  <span className="px-2.5 py-1 rounded-lg bg-zinc-900/90 text-zinc-300 text-xs font-medium border border-zinc-800">REST APIs</span>
                </div>
              </div>
            </div>

            {/* Right Column: Key Achievements */}
            <div className="md:col-span-7 lg:col-span-8 flex flex-col justify-center gap-4">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-orange-400 mb-1">
                Key Contributions & Impact
              </div>

              <div className="bg-zinc-900/50 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-zinc-800/80 flex flex-col divide-y divide-zinc-800/70 shadow-lg">
                {/* Item 1 */}
                <div className="flex items-start gap-3.5 pb-4">
                  <div className="w-7 h-7 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0 mt-0.5">
                    <CheckCircle2 size={15} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white mb-0.5">RESTful API Architecture</div>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      Designed & implemented scalable RESTful APIs using <span className="text-white font-semibold">Node.js</span> & <span className="text-white font-semibold">Express.js</span> to streamline frontend-backend integration.
                    </p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-start gap-3.5 py-4">
                  <div className="w-7 h-7 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0 mt-0.5">
                    <CheckCircle2 size={15} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white mb-0.5">Database Performance & Aggregations</div>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      Optimized <span className="text-white font-semibold">MongoDB</span> queries with custom indexing and aggregation pipelines to enhance data retrieval speeds.
                    </p>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-start gap-3.5 pt-4">
                  <div className="w-7 h-7 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0 mt-0.5">
                    <CheckCircle2 size={15} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white mb-0.5">Authentication & Agile Delivery</div>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      Implemented <span className="text-white font-semibold">JWT auth</span> & role-based access control (RBAC), collaborating in cross-functional Agile sprints.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------- SECTION 2: FEATURED PROJECTS ------------------- */}
      <div id="projects" className="scroll-mt-24">
        {/* Featured Projects Header - Left Aligned */}
        <div className="flex flex-col items-start mb-10 sm:mb-12">
          <div className="flex items-center gap-2 text-blue-400 text-xs md:text-sm mb-4 bg-black/70 backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-blue-500/30 shadow-lg">
            <FolderCode size={16} className="text-blue-400 shrink-0" />
            <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px]">Featured Projects</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-medium leading-[1.1] text-white tracking-tight mb-3">
            Built With Purpose.<br />
            <span className="text-orange-400 italic font-serif">Scale With Impact.</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed">
            Full-stack platforms, autonomous AI systems, and interactive data visualization suites.
          </p>
        </div>

        {/* Projects Grid - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
          {/* Project 01: Campusnix */}
          <div className="rounded-[24px] sm:rounded-[36px] bg-black/70 backdrop-blur-xl border border-zinc-800/80 p-5 sm:p-7 flex flex-col justify-between shadow-2xl group hover:border-zinc-700 transition-all duration-300 relative overflow-hidden">
            <div className="relative z-10 flex flex-col gap-5">
              {/* Header: Title + Action Links */}
              <div className="flex justify-between items-start pb-4 border-b border-zinc-800/60">
                <div>
                  <h3 className="font-bold text-xl sm:text-2xl leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-blue-500">Campusnix</h3>
                  <div className="text-xs sm:text-sm text-zinc-400 font-medium mt-1">
                    Campus Placement Management Portal
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="https://campusnix.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    title="Live Demo - Campusnix"
                    className="h-9 px-3.5 rounded-full bg-zinc-900 flex items-center gap-1.5 text-xs text-zinc-300 hover:text-blue-400 hover:bg-zinc-800 transition-all border border-zinc-800 font-medium"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href="https://github.com/sayan4312/Campusnix"
                    target="_blank"
                    rel="noreferrer"
                    title="View Campusnix on GitHub"
                    className="w-9 h-9 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all border border-zinc-800"
                  >
                    <Github size={15} />
                  </a>
                </div>
              </div>

              {/* Inner Shell - Feature Highlights with Divided Items */}
              <div className="bg-zinc-900/50 p-4 sm:p-5 rounded-2xl border border-zinc-800/80 flex flex-col divide-y divide-zinc-800/70 shadow-inner">
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed pb-3">
                  Centralized campus recruitment portal engineered for <span className="text-white font-semibold">Students</span>, <span className="text-white font-semibold">TPOs</span> & <span className="text-white font-semibold">Admins</span>.
                </p>
                <div className="py-2.5 flex items-start gap-2.5 text-xs text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0 mt-1.5 shadow-[0_0_8px_rgba(96,165,250,0.6)]" />
                  <span>Automated student eligibility filtering & drive registrations</span>
                </div>
                <div className="py-2.5 flex items-start gap-2.5 text-xs text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0 mt-1.5 shadow-[0_0_8px_rgba(96,165,250,0.6)]" />
                  <span>Multi-role dashboards for Applicants, TPOs & Recruiters</span>
                </div>
                <div className="pt-2.5 flex items-start gap-2.5 text-xs text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0 mt-1.5 shadow-[0_0_8px_rgba(96,165,250,0.6)]" />
                  <span>Secure resume submissions & JWT authentication</span>
                </div>
              </div>
            </div>

            {/* Tech Stack Footer */}
            <div className="pt-4 mt-4 border-t border-zinc-800/60 flex flex-wrap gap-2 relative z-10 items-center">
              <span className="text-[11px] font-mono text-zinc-400 font-medium uppercase tracking-wider mr-1">Stack:</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">React.js</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">Node.js</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">MongoDB</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">JWT</span>
            </div>
          </div>

          {/* Project 02: AgentForge */}
          <div className="rounded-[24px] sm:rounded-[36px] bg-black/70 backdrop-blur-xl border border-zinc-800/80 p-5 sm:p-7 flex flex-col justify-between shadow-2xl group hover:border-zinc-700 transition-all duration-300 relative overflow-hidden">
            <div className="relative z-10 flex flex-col gap-5">
              {/* Header: Title + Action Links */}
              <div className="flex justify-between items-start pb-4 border-b border-zinc-800/60">
                <div>
                  <h3 className="font-bold text-xl sm:text-2xl leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">AgentForge</h3>
                  <div className="text-xs sm:text-sm text-zinc-400 font-medium mt-1">
                    Autonomous Meta-Engineering AI Platform
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="https://agent-forge-studio.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    title="Live Demo - AgentForge"
                    className="h-9 px-3.5 rounded-full bg-zinc-900 flex items-center gap-1.5 text-xs text-zinc-300 hover:text-emerald-400 hover:bg-zinc-800 transition-all border border-zinc-800 font-medium"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href="https://github.com/sayan4312/AgentForge"
                    target="_blank"
                    rel="noreferrer"
                    title="View AgentForge on GitHub"
                    className="w-9 h-9 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all border border-zinc-800"
                  >
                    <Github size={15} />
                  </a>
                </div>
              </div>

              {/* Inner Shell - Feature Highlights with Divided Items */}
              <div className="bg-zinc-900/50 p-4 sm:p-5 rounded-2xl border border-zinc-800/80 flex flex-col divide-y divide-zinc-800/70 shadow-inner">
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed pb-3">
                  Meta-engineering platform built on <span className="text-white font-semibold">Google's AI stack</span> to turn prompts into production AI agents.
                </p>
                <div className="py-2.5 flex items-start gap-2.5 text-xs text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                  <span>Autonomous 4-stage prompt synthesis pipeline</span>
                </div>
                <div className="py-2.5 flex items-start gap-2.5 text-xs text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                  <span>Powered by Gemini 2.0 Flash, Google ADK & FastMCP</span>
                </div>
                <div className="pt-2.5 flex items-start gap-2.5 text-xs text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                  <span>ChromaDB vector store semantic memory retrieval</span>
                </div>
              </div>
            </div>

            {/* Tech Stack Footer */}
            <div className="pt-4 mt-4 border-t border-zinc-800/60 flex flex-wrap gap-2 relative z-10 items-center">
              <span className="text-[11px] font-mono text-zinc-400 font-medium uppercase tracking-wider mr-1">Stack:</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">Gemini 2.0</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">Python</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">FastMCP</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">ChromaDB</span>
            </div>
          </div>

          {/* Project 03: LunarVision */}
          <div className="rounded-[24px] sm:rounded-[36px] bg-black/70 backdrop-blur-xl border border-zinc-800/80 p-5 sm:p-7 flex flex-col justify-between shadow-2xl group hover:border-zinc-700 transition-all duration-300 relative overflow-hidden">
            <div className="relative z-10 flex flex-col gap-5">
              {/* Header: Title */}
              <div className="pb-4 border-b border-zinc-800/60">
                <h3 className="font-bold text-xl sm:text-2xl leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-300 to-indigo-400">LunarVision</h3>
                <div className="text-xs sm:text-sm text-zinc-400 font-medium mt-1">
                  AI-Powered Lunar Imagery Enhancement Platform
                </div>
              </div>

              {/* Inner Shell - Feature Highlights with Divided Items */}
              <div className="bg-zinc-900/50 p-4 sm:p-5 rounded-2xl border border-zinc-800/80 flex flex-col divide-y divide-zinc-800/70 shadow-inner">
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed pb-3">
                  AI platform designed to enhance visibility of <span className="text-white font-semibold">permanently shadowed regions (PSRs)</span> in <span className="text-white font-semibold">Chandrayaan-2 lunar imagery</span>.
                </p>
                <div className="py-2.5 flex items-start gap-2.5 text-xs text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0 mt-1.5 shadow-[0_0_8px_rgba(192,132,252,0.6)]" />
                  <span>Interactive image comparison, noise-reduction & quality metrics</span>
                </div>
                <div className="py-2.5 flex items-start gap-2.5 text-xs text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0 mt-1.5 shadow-[0_0_8px_rgba(192,132,252,0.6)]" />
                  <span>Explainable AI insights & scientific validation diagnostic tools</span>
                </div>
                <div className="pt-2.5 flex items-start gap-2.5 text-xs text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0 mt-1.5 shadow-[0_0_8px_rgba(192,132,252,0.6)]" />
                  <span>D3.js & Recharts dashboards with Framer Motion animations</span>
                </div>
              </div>
            </div>

            {/* Tech Stack Footer */}
            <div className="pt-4 mt-4 border-t border-zinc-800/60 flex flex-wrap gap-2 relative z-10 items-center">
              <span className="text-[11px] font-mono text-zinc-400 font-medium uppercase tracking-wider mr-1">Stack:</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">React 18</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">Redux</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">D3.js</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">Recharts</span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-medium border border-zinc-800">Tailwind</span>
            </div>
          </div>
        </div>

        {/* More Projects on GitHub CTA Button - Left Aligned */}
        <div className="mt-10 sm:mt-12 flex justify-start">
          <a
            href="https://github.com/sayan4312"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto bg-black/70 hover:bg-zinc-900 text-white border border-zinc-700/80 hover:border-zinc-500 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-semibold transition-all shadow-2xl flex items-center justify-center gap-3 group backdrop-blur-xl"
          >
            <Github size={18} className="text-white group-hover:scale-110 transition-transform shrink-0" />
            <span>More Projects on GitHub</span>
            <ArrowRight size={16} className="text-zinc-400 group-hover:translate-x-1 group-hover:text-white transition-all shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
