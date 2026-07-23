import { Cpu, Database, Server, Terminal, Wrench } from "lucide-react";

export default function InnerPlanetsSection() {
  return (
    <section id="skills" className="min-h-screen py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto w-full flex flex-col justify-center relative z-10">
      {/* Header Tag */}
      <div className="flex flex-col items-start mb-10 sm:mb-12">
        <div className="flex items-center gap-2 text-orange-400 text-xs md:text-sm mb-4 bg-black/70 backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-orange-500/30">
          <Terminal size={16} className="text-orange-400 shrink-0" />
          <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px]">Core Capabilities & Resume Skills</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-medium leading-[1.1] text-white">
          Technical Arsenal &<br />
          <span className="text-zinc-400">Core CS Stack</span>
        </h2>
      </div>

      {/* Grid of Core Resume Skill Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Languages */}
        <div className="bg-black/60 backdrop-blur-xl border border-zinc-800/80 rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 flex flex-col justify-between min-h-[260px] sm:min-h-[280px] hover:border-orange-500/40 transition-all shadow-2xl group">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 group-hover:scale-110 transition-transform">
            <Cpu size={20} className="sm:w-[22px] sm:h-[22px]" />
          </div>
          <div className="mt-5 sm:mt-6">
            <div className="text-[10px] sm:text-[11px] font-mono text-orange-400 uppercase tracking-wider mb-1.5 sm:mb-2">Programming Languages</div>
            <h3 className="text-white font-medium text-base sm:text-lg mb-2.5 sm:mb-3">Core Languages</h3>
            <div className="flex flex-wrap gap-2 text-xs text-zinc-300">
              <span className="bg-zinc-800/80 px-2.5 py-1 rounded-md border border-zinc-700">Java</span>
              <span className="bg-zinc-800/80 px-2.5 py-1 rounded-md border border-zinc-700">C</span>
              <span className="bg-zinc-800/80 px-2.5 py-1 rounded-md border border-zinc-700">Python</span>
              <span className="bg-zinc-800/80 px-2.5 py-1 rounded-md border border-zinc-700">JavaScript</span>
            </div>
          </div>
        </div>

        {/* Web Engineering */}
        <div className="bg-black/60 backdrop-blur-xl border border-zinc-800/80 rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 flex flex-col justify-between min-h-[260px] sm:min-h-[280px] hover:border-orange-500/40 transition-all shadow-2xl group">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
            <Server size={20} className="sm:w-[22px] sm:h-[22px]" />
          </div>
          <div className="mt-5 sm:mt-6">
            <div className="text-[10px] sm:text-[11px] font-mono text-blue-400 uppercase tracking-wider mb-1.5 sm:mb-2">Web & Frameworks</div>
            <h3 className="text-white font-medium text-base sm:text-lg mb-2.5 sm:mb-3">Frontend & Backend</h3>
            <div className="flex flex-wrap gap-1.5 text-xs text-zinc-300">
              <span className="bg-zinc-800/80 px-2.5 py-1 rounded-md border border-zinc-700">React.js</span>
              <span className="bg-zinc-800/80 px-2.5 py-1 rounded-md border border-zinc-700">Node.js</span>
              <span className="bg-zinc-800/80 px-2.5 py-1 rounded-md border border-zinc-700">Express.js</span>
              <span className="bg-zinc-800/80 px-2.5 py-1 rounded-md border border-zinc-700">REST APIs</span>
              <span className="bg-zinc-800/80 px-2.5 py-1 rounded-md border border-zinc-700">Spring Boot</span>
            </div>
          </div>
        </div>

        {/* Databases */}
        <div className="bg-black/60 backdrop-blur-xl border border-zinc-800/80 rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 flex flex-col justify-between min-h-[260px] sm:min-h-[280px] hover:border-orange-500/40 transition-all shadow-2xl group">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
            <Database size={20} className="sm:w-[22px] sm:h-[22px]" />
          </div>
          <div className="mt-5 sm:mt-6">
            <div className="text-[10px] sm:text-[11px] font-mono text-emerald-400 uppercase tracking-wider mb-1.5 sm:mb-2">Data Persistence</div>
            <h3 className="text-white font-medium text-base sm:text-lg mb-2.5 sm:mb-3">Databases</h3>
            <div className="flex flex-wrap gap-2 text-xs text-zinc-300">
              <span className="bg-zinc-800/80 px-2.5 py-1 rounded-md border border-zinc-700">MongoDB</span>
              <span className="bg-zinc-800/80 px-2.5 py-1 rounded-md border border-zinc-700">MySQL</span>
              <span className="bg-zinc-800/80 px-2.5 py-1 rounded-md border border-zinc-700">Oracle DB</span>
            </div>
          </div>
        </div>

        {/* Developer Tools & Core CS */}
        <div className="bg-black/60 backdrop-blur-xl border border-zinc-800/80 rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 flex flex-col justify-between min-h-[260px] sm:min-h-[280px] hover:border-orange-500/40 transition-all shadow-2xl group">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
            <Wrench size={20} className="sm:w-[22px] sm:h-[22px]" />
          </div>
          <div className="mt-5 sm:mt-6">
            <div className="text-[10px] sm:text-[11px] font-mono text-amber-400 uppercase tracking-wider mb-1.5 sm:mb-2">Core CS & Tools</div>
            <h3 className="text-white font-medium text-base sm:text-lg mb-2.5 sm:mb-3">CS Fundamentals</h3>
            <div className="flex flex-wrap gap-1.5 text-xs text-zinc-300">
              <span className="bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700">Git</span>
              <span className="bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700">Postman</span>
              <span className="bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700">OOP</span>
              <span className="bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700">DSA</span>
              <span className="bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700">OS</span>
              <span className="bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700">DBMS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
