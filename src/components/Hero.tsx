import { ArrowRight, Globe } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto w-full min-h-[85vh] sm:min-h-[90vh] flex flex-col justify-center">
      {/* Background large text */}
      <div className="absolute -bottom-10 sm:-bottom-20 left-4 sm:-left-10 text-[24vw] sm:text-[20vw] font-bold text-white/[0.05] sm:text-white/[0.03] -z-10 leading-none tracking-tighter pointer-events-none select-none">
        SAYAN
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Column - Text Content */}
        <div className="lg:col-span-7 flex flex-col items-start max-w-xl">
          {/* Tag */}
          <div className="flex items-center gap-2 text-zinc-300 text-xs sm:text-sm mb-4 sm:mb-6 bg-black/70 backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-orange-500/30 text-orange-400 shadow-lg max-w-full">
            <Globe size={14} className="text-orange-400 shrink-0" />
            <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px] truncate">Full Stack Developer & Software Engineer</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-medium leading-[1.08] tracking-tight text-white mb-5 sm:mb-6">
            Building<br />
            Software That<br />
            Explores <span className="italic font-serif text-orange-400">Beyond</span>
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base md:text-lg max-w-md mb-8 sm:mb-10 leading-relaxed">
            Software Developer passionate about building software, crafting exceptional user experiences, and turning ambitious ideas into real products.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10 sm:mb-14 w-full">
            <a
              href="#work"
              className="bg-[#ff3b00] hover:bg-[#e63500] text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-medium transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 inline-flex w-auto"
            >
              View My Work
              <ArrowRight size={16} />
            </a>
            <div className="flex items-center gap-3 sm:ml-4">
              <div className="flex -space-x-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-zinc-800 border-2 border-black flex items-center justify-center text-xs font-bold text-orange-400">M</div>
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-orange-800 border-2 border-black flex items-center justify-center text-xs font-bold text-white">E</div>
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-red-800 border-2 border-black flex items-center justify-center text-xs font-bold text-white">R</div>
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-700 border-2 border-black flex items-center justify-center text-xs font-bold text-white">N</div>
              </div>
              <div className="text-xs">
                <div className="font-semibold text-white">MERN Stack</div>
                <div className="text-zinc-400 text-[11px]">Full Stack Engineering</div>
              </div>
            </div>
          </div>

          {/* Stats - No line border on mobile view */}
          <div className="flex gap-8 sm:gap-16 border-t-0 sm:border-t border-zinc-800/80 pt-2 sm:pt-8 w-full max-w-md relative">
            <div className="relative">
              <div className="text-3xl sm:text-4xl md:text-5xl font-medium text-white mb-1">20+</div>
              <div className="text-[10px] sm:text-xs text-zinc-400 uppercase tracking-wider">Major Projects</div>
              <span className="absolute -top-1 -right-3 text-orange-500 text-base sm:text-lg">*</span>
            </div>
            <div className="relative">
              <div className="text-3xl sm:text-4xl md:text-5xl font-medium text-white mb-1">8.97</div>
              <div className="text-[10px] sm:text-xs text-zinc-400 uppercase tracking-wider">CGPA (CSE)</div>
              <span className="absolute -top-1 -right-3 text-orange-500 text-base sm:text-lg">*</span>
            </div>
          </div>
        </div>

        {/* Right side background visual space */}
        <div className="hidden lg:block lg:col-span-5 pointer-events-none"></div>
      </div>
    </section>
  );
}
