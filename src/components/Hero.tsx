import { useState, useEffect } from "react";
import { ArrowRight, Globe, Github, Linkedin, Mail, FileText } from "lucide-react";

const ROLES = [
  "Software Engineer",
  "Java Full Stack Developer",
  "MERN Stack Developer",
  "Problem Solver"
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = ROLES[roleIndex];
    let typingSpeed = isDeleting ? 80 : 160;

    if (!isDeleting && currentText === fullText) {
      typingSpeed = 1000; // Pause 1 sec after writing
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
      typingSpeed = 600;
      return;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText.length + 1 === fullText.length) {
          setIsDeleting(true);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  return (
    <section className="relative pt-24 sm:pt-36 pb-12 sm:pb-20 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto w-full min-h-[85vh] sm:min-h-[90vh] flex flex-col justify-center">
      {/* Background large text - Desktop only to avoid mobile clutter */}
      <div className="hidden sm:block absolute -bottom-20 left-4 sm:-left-10 text-[20vw] font-bold text-white/[0.03] -z-10 leading-none tracking-tighter pointer-events-none select-none">
        SAYAN
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Column - Text Content */}
        <div className="lg:col-span-7 flex flex-col items-start max-w-xl">
          {/* Tag */}
          <div className="flex items-center gap-2 text-zinc-300 text-xs sm:text-sm mb-4 sm:mb-6 bg-black/70 backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-orange-500/30 text-orange-400 shadow-lg max-w-full">
            <Globe size={14} className="text-orange-400 shrink-0" />
            <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px] truncate">
              Available For Opportunities
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[72px] font-medium leading-[1.1] tracking-tight text-white mb-5 sm:mb-6">
            <span className="block text-xl sm:text-3xl md:text-4xl font-light text-zinc-400 mb-1">Hi, I am</span>
            <span className="block text-white font-bold text-5xl sm:text-7xl md:text-[84px] my-1 tracking-tight">Sayan Das</span>
            <span className="block text-2xl sm:text-4xl md:text-5xl mt-2 min-h-[1.3em] font-light text-zinc-300">
              <span className="text-orange-400 font-serif italic">{currentText}</span>
              <span className="animate-pulse text-orange-400 font-sans ml-1">|</span>
            </span>
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base md:text-lg max-w-md mb-8 sm:mb-10 leading-relaxed">
            Software Developer passionate about building software, crafting exceptional user experiences, and turning ambitious ideas into real products.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10 sm:mb-14 w-full">
            <a
              href="#work"
              className="bg-[#ff3b00] hover:bg-[#e63500] text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-medium transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 inline-flex w-auto"
            >
              View My Work
              <ArrowRight size={16} />
            </a>

            {/* Quick Profile Links with Context Icons */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <a
                href="https://github.com/sayan4312"
                target="_blank"
                rel="noreferrer"
                title="GitHub Profile - sayan4312"
                aria-label="GitHub Profile"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-zinc-900/80 backdrop-blur-md border border-zinc-800/80 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 hover:bg-zinc-800 transition-all shadow-md"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/sayandas4312/"
                target="_blank"
                rel="noreferrer"
                title="LinkedIn Profile - sayandas4312"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-zinc-900/80 backdrop-blur-md border border-zinc-800/80 flex items-center justify-center text-zinc-400 hover:text-blue-400 hover:border-zinc-700 hover:bg-zinc-800 transition-all shadow-md"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:sayandas4312@gmail.com"
                title="Email Sayan Das"
                aria-label="Send Email"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-zinc-900/80 backdrop-blur-md border border-zinc-800/80 flex items-center justify-center text-zinc-400 hover:text-orange-400 hover:border-zinc-700 hover:bg-zinc-800 transition-all shadow-md"
              >
                <Mail size={18} />
              </a>
              <a
                href="https://drive.google.com/file/d/1VmW6syBzl3S2bk0erSIkBP-mLd-JeAUD/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                title="Download Resume"
                className="h-10 sm:h-11 px-4 rounded-full bg-zinc-900/80 backdrop-blur-md border border-zinc-800/80 flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white hover:border-orange-500/40 hover:bg-zinc-800 transition-all shadow-md"
              >
                <FileText size={16} className="text-orange-400" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Stats - No line border on mobile view */}
          <div className="flex gap-8 sm:gap-16 border-t-0 sm:border-t border-zinc-800/80 mt-6 sm:mt-10 pt-4 sm:pt-8 w-full max-w-md relative">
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
