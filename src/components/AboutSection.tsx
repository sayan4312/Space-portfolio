import { Github, Linkedin, Mail, Compass, Cpu, Code2, GraduationCap } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="min-h-screen py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto w-full flex flex-col justify-center relative z-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-16 gap-6 md:gap-8">
        <div>
          <div className="flex items-center gap-2.5 text-orange-400 text-xs md:text-sm mb-4 sm:mb-6 bg-black/70 backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-orange-500/30 w-fit">
            <Compass size={16} className="text-orange-400 shrink-0" />
            <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px]">About Me & Education</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-medium leading-[1.1] text-white">
            The Mind<br />
            <span className="text-zinc-400">Behind The Code</span>
          </h2>
        </div>

        <div className="flex gap-3 sm:gap-4">
          <a
            href="https://github.com/sayan4312"
            target="_blank"
            rel="noreferrer"
            title="GitHub Profile"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-zinc-800 bg-black/40 backdrop-blur-md flex items-center justify-center text-zinc-400 hover:text-white hover:border-orange-500 transition-all hover:scale-105"
          >
            <Github size={16} className="sm:w-[18px] sm:h-[18px]" />
          </a>
          <a
            href="https://www.linkedin.com/in/sayandas4312/"
            target="_blank"
            rel="noreferrer"
            title="LinkedIn Profile"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center text-black hover:bg-zinc-200 transition-all shadow-lg hover:scale-105"
          >
            <Linkedin size={16} className="sm:w-[18px] sm:h-[18px]" />
          </a>
          <a
            href="mailto:sayandas4312@gmail.com"
            title="Email Sayan Das"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-zinc-800 bg-black/40 backdrop-blur-md flex items-center justify-center text-zinc-400 hover:text-orange-400 hover:border-orange-500 transition-all hover:scale-105"
          >
            <Mail size={16} className="sm:w-[18px] sm:h-[18px]" />
          </a>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Left Code Editor Glass Card - Compact on mobile, full on desktop */}
        <div className="lg:col-span-5 rounded-[28px] sm:rounded-[40px] bg-black/60 backdrop-blur-xl border border-zinc-800/80 relative overflow-hidden flex flex-col shadow-2xl min-h-0 sm:min-h-[440px]">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-950/20 via-black/40 to-black opacity-90"></div>

          {/* Code Editor Header */}
          <div className="px-4 sm:px-8 py-3.5 sm:py-6 border-b border-zinc-800/60 flex items-center justify-between relative z-10">
            <div className="flex gap-2">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80"></div>
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="text-[11px] sm:text-xs font-mono text-zinc-400 flex items-center gap-1.5">
              <Code2 size={14} className="text-orange-400" /> profile.ts
            </div>
          </div>

          {/* Code Content - Compact scroll on mobile, full height on desktop */}
          <div className="p-4 sm:p-7 font-mono text-[10px] sm:text-xs text-zinc-300 relative z-10 flex-1 flex flex-col gap-1.5 overflow-y-auto sm:overflow-x-auto max-h-[190px] sm:max-h-none leading-relaxed">
            <div><span className="text-orange-400">const</span> <span className="text-blue-400">developer</span> = {'{'}</div>
            <div className="pl-4 sm:pl-5"><span className="text-zinc-400">name:</span> <span className="text-green-400">'Sayan Das'</span>,</div>
            <div className="pl-4 sm:pl-5"><span className="text-zinc-400">role:</span> <span className="text-green-400">'Software Engineer'</span>,</div>
            <div className="pl-4 sm:pl-5"><span className="text-zinc-400">education:</span> <span className="text-green-400">'B.Tech CSE (Data Science)'</span>,</div>
            <div className="pl-4 sm:pl-5"><span className="text-zinc-400">university:</span> <span className="text-green-400">'Anurag University'</span>,</div>
            <div className="pl-4 sm:pl-5"><span className="text-zinc-400">cgpa:</span> <span className="text-amber-400">8.97</span>,</div>
            <div className="pl-4 sm:pl-5"><span className="text-zinc-400">internship:</span> <span className="text-green-400">'Full Stack @ Unified Mentor'</span>,</div>
            <div className="pl-4 sm:pl-5"><span className="text-zinc-400">codeVitaRank:</span> <span className="text-amber-400">2913</span> <span className="text-zinc-500">// Global S13</span>,</div>
            <div className="pl-4 sm:pl-5"><span className="text-zinc-400">coreStack:</span> [<span className="text-green-400">'React'</span>, <span className="text-green-400">'Node'</span>, <span className="text-green-400">'MongoDB'</span>, <span className="text-green-400">'Java'</span>],</div>
            <div className="pl-4 sm:pl-5"><span className="text-zinc-400">projects:</span> [<span className="text-green-400">'Campusnix'</span>, <span className="text-green-400">'AgentForge'</span>],</div>
            <div className="pl-4 sm:pl-5"><span className="text-zinc-400">location:</span> <span className="text-green-400">'Hyderabad, India'</span></div>
            <div>{'};'}</div>
            <br />
            <div><span className="text-orange-400">function</span> <span className="text-blue-400">buildSystem</span>() {'{'}</div>
            <div className="pl-4 sm:pl-5"><span className="text-orange-400">return</span> <span className="text-blue-400">developer</span>.coreStack.map(tech =&gt; ({'{'}</div>
            <div className="pl-8 sm:pl-10"><span className="text-zinc-400">architecture:</span> <span className="text-green-400">`RESTful API / ${'{'}tech{'}'}`</span>,</div>
            <div className="pl-8 sm:pl-10"><span className="text-zinc-400">auth:</span> <span className="text-green-400">'JWT & Role-Based Access'</span></div>
            <div className="pl-4 sm:pl-5">{'}'}));</div>
            <div>{'}'}</div>
          </div>
        </div>

        {/* Right Content Column Wrapped in Outer Glass Shell (Work Exp Style) */}
        <div className="lg:col-span-7 rounded-[32px] sm:rounded-[40px] bg-black/70 backdrop-blur-xl border border-zinc-800/80 p-6 sm:p-8 flex flex-col justify-between gap-6 sm:gap-8 shadow-2xl">
          {/* Top Summary Card - Inner Shell */}
          <div className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800/80 p-5 sm:p-7 rounded-2xl sm:rounded-3xl shadow-lg">
            <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-white">
              Software Developer with strong foundations in <span className="font-semibold text-orange-400">DSA & Core CS</span>, combined with hands-on experience building full-stack web applications.
            </p>
          </div>

          {/* Cards Grid (Skills Summary + TCS CodeVita #2913) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {/* Technical Arsenal Card - Inner Shell */}
            <div className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800/80 rounded-[20px] sm:rounded-[32px] p-4 sm:p-8 flex flex-col justify-between min-h-0 sm:min-h-[260px] shadow-lg">
              <div>
                <div className="text-xl sm:text-3xl font-medium text-white mb-1 flex items-center gap-2.5">
                  <Cpu size={22} className="text-orange-400 shrink-0" />
                  Skills Summary
                </div>
                <div className="text-[11px] sm:text-xs text-zinc-400 font-mono uppercase tracking-wider">Technical Stack</div>
              </div>

              <div className="flex flex-col gap-4 sm:gap-5 mt-4 sm:mt-5">
                <div className="grid grid-cols-2 gap-y-2 text-zinc-300 text-xs font-medium">
                  <div>• React.js & Node.js</div>
                  <div>• Express & Spring Boot</div>
                  <div>• MongoDB & MySQL</div>
                  <div>• Java, C, Python, JS</div>
                  <div>• REST APIs & JWT</div>
                  <div>• Git & Postman</div>
                </div>
                <a
                  href="https://drive.google.com/file/d/1VmW6syBzl3S2bk0erSIkBP-mLd-JeAUD/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open("https://drive.google.com/file/d/1VmW6syBzl3S2bk0erSIkBP-mLd-JeAUD/view?usp=sharing", "_blank", "noopener,noreferrer");
                  }}
                  className="w-full py-2.5 sm:py-3 bg-[#ff3b00] hover:bg-[#e63500] text-white rounded-full text-xs sm:text-sm font-semibold transition-colors shadow-lg shadow-orange-500/20 text-center block cursor-pointer"
                >
                  Download Resume
                </a>
              </div>
            </div>

            {/* Orange Highlight Card - TCS CodeVita Season 13 */}
            <div className="bg-gradient-to-br from-[#ff3b00] to-[#b32700] rounded-[20px] sm:rounded-[32px] p-4 sm:p-8 flex flex-col justify-between relative overflow-hidden min-h-[220px] sm:min-h-[260px] text-white shadow-xl">
              <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>

              <div className="flex justify-between items-center text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-wider relative z-10 text-white/90">
                <span>Competitive Coding</span>
                <span>Season 13</span>
              </div>

              <div className="relative z-10 mt-4 sm:mt-8">
                <div className="text-3xl sm:text-[54px] leading-none font-bold mb-2 tracking-tight text-white">
                  #2913
                </div>
                <div className="text-xs font-medium text-white/95 leading-relaxed">
                  Secured Global Rank <span className="font-bold text-amber-200">2913</span> in <span className="font-bold text-white">TCS CodeVita Season 13</span> showcasing exceptional algorithmic skills.
                </div>
              </div>
            </div>
          </div>

          {/* Anurag University Education Banner - Inner Shell */}
          <div className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800/80 p-4 sm:p-6 rounded-xl sm:rounded-3xl shadow-lg flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-zinc-300 font-medium">
              <GraduationCap size={22} className="text-orange-400 shrink-0" />
              <div>
                <div className="text-white font-semibold text-sm sm:text-base">Anurag University</div>
                <div className="text-zinc-400 text-[11px] sm:text-xs">B.Tech CSE Data Science (2022–2026)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
