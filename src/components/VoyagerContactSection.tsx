import { Send, ArrowRight, Github, Linkedin, Mail, Sparkles, Terminal } from "lucide-react";

export default function VoyagerContactSection() {
  return (
    <section id="contact" className="min-h-screen py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto w-full flex flex-col justify-center relative z-10">
      {/* Header Tag */}
      <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
        <div className="flex items-center gap-2 text-orange-400 text-xs md:text-sm mb-4 sm:mb-6 bg-black/70 backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-orange-500/30">
          <Terminal size={16} className="text-orange-400 shrink-0" />
          <span className="font-semibold uppercase tracking-wider text-[10px] sm:text-[11px]">Contact & Opportunities</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-[64px] font-medium leading-[1.05] text-white mb-4 sm:mb-6">
          Into The Infinite.<br />
          <span className="text-orange-400 italic font-serif">Let's Build The Future.</span>
        </h2>
        <p className="text-zinc-400 text-sm sm:text-lg max-w-xl leading-relaxed">
          Open for full-time software engineering roles, full-stack development projects, and innovative tech collaborations.
        </p>
      </div>

      {/* Main Glass Mission Terminal Card */}
      <div className="max-w-4xl mx-auto w-full bg-black/60 backdrop-blur-2xl border border-zinc-800/90 rounded-[28px] sm:rounded-[40px] p-6 sm:p-10 md:p-14 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 text-orange-500/10 pointer-events-none hidden sm:block">
          <Sparkles size={180} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-center relative z-10">
          {/* Left Info */}
          <div className="flex flex-col gap-5 sm:gap-6">
            <div className="text-[11px] font-mono text-orange-400 uppercase tracking-widest flex items-center gap-2">
              <Send size={14} /> Direct Transmission
            </div>
            
            <div className="text-xl sm:text-2xl md:text-3xl font-medium text-white">
              Ready to collaborate on high-impact systems?
            </div>

            <div className="flex flex-col gap-2.5 text-xs sm:text-sm text-zinc-400">
              <a href="mailto:sayandas4312@gmail.com" className="flex items-center gap-3 hover:text-orange-400 transition-colors group">
                <Mail size={16} className="text-orange-400 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="truncate underline underline-offset-4 decoration-zinc-700 group-hover:decoration-orange-400">sayandas4312@gmail.com</span>
              </a>
              <div className="flex items-center gap-3">
                <Sparkles size={16} className="text-orange-400 shrink-0" />
                <span>Hyderabad, Telangana, India</span>
              </div>
            </div>

            {/* Social & Resume Buttons */}
            <div className="flex items-center gap-3 sm:gap-4 mt-2">
              <a
                href="https://github.com/sayan4312"
                target="_blank"
                rel="noreferrer"
                title="GitHub Profile (sayan4312)"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-zinc-700 bg-black/40 flex items-center justify-center text-zinc-300 hover:text-white hover:border-orange-500 transition-all hover:scale-105"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/sayandas4312/"
                target="_blank"
                rel="noreferrer"
                title="LinkedIn Profile (sayandas4312)"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-zinc-700 bg-black/40 flex items-center justify-center text-zinc-300 hover:text-white hover:border-orange-500 transition-all hover:scale-105"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://drive.google.com/file/d/1VmW6syBzl3S2bk0erSIkBP-mLd-JeAUD/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  window.open("https://drive.google.com/file/d/1VmW6syBzl3S2bk0erSIkBP-mLd-JeAUD/view?usp=sharing", "_blank", "noopener,noreferrer");
                }}
                title="Download Resume (Google Drive PDF)"
                className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full border border-orange-500/40 bg-orange-500/10 flex items-center gap-2 text-xs sm:text-sm font-semibold text-orange-400 hover:bg-orange-500 hover:text-white transition-all hover:scale-105 shadow-lg cursor-pointer pointer-events-auto"
              >
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Direct Action Card */}
          <div className="bg-gradient-to-br from-orange-600 to-amber-600 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between text-white shadow-xl min-h-[240px] sm:min-h-[260px]">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-orange-100 mb-2">
                Get In Touch
              </div>
              <div className="text-xl sm:text-2xl font-bold mb-2.5">
                Let's Talk About Your Project
              </div>
              <p className="text-xs text-white/80 leading-relaxed">
                Whether you need a backend API architect or a full-stack MERN engineer, I'm ready to contribute.
              </p>
            </div>

            <a
              href="mailto:sayandas4312@gmail.com?subject=Portfolio%20Inquiry%20-%20Full%20Stack%20Role"
              className="w-full mt-6 py-3.5 sm:py-4 bg-black hover:bg-zinc-900 text-white font-semibold rounded-2xl text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-lg group hover:scale-[1.02]"
            >
              <span>Send Direct Message</span>
              <ArrowRight size={16} className="text-orange-400 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
