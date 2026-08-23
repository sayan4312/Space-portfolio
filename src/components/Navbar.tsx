import { useState } from "react";
import { Hexagon, Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between py-4 sm:py-6 px-4 sm:px-8 md:px-12 max-w-[1400px] mx-auto w-full absolute top-0 left-0 right-0 z-50">
      <div className="flex items-center gap-3">
        <img src="/icon.png?v=2" alt="Sayan Das Logo" className="w-10 h-10 sm:w-12 sm:h-12 object-contain shrink-0" />
        <span className="text-xl sm:text-2xl font-bold tracking-wide text-white">Sayan Das</span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-6 bg-zinc-900/70 backdrop-blur-md border border-zinc-800 rounded-full px-6 py-2.5 text-sm text-zinc-300">
        <a href="#work" className="cursor-pointer hover:text-white transition-colors">Work</a>
        <a href="#projects" className="cursor-pointer hover:text-white transition-colors">Projects</a>
        <a href="#skills" className="cursor-pointer hover:text-white transition-colors">Expertise</a>
        <a href="#about" className="cursor-pointer hover:text-white transition-colors">About Me</a>
        <a href="#contact" className="cursor-pointer hover:text-white transition-colors">Contact</a>
      </div>

      {/* CTA Button & Mobile Menu Icon */}
      <div className="flex items-center gap-3">
        <a
          href="#contact"
          className="bg-white text-black px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold hover:bg-zinc-200 transition-colors shrink-0"
        >
          Let's Talk
        </a>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-white"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Slideout Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 bg-black/90 backdrop-blur-2xl border border-zinc-800 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 z-50 text-sm text-zinc-200 animate-in fade-in slide-in-from-top-4 duration-200">
          <a
            href="#work"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-zinc-800/60 hover:text-orange-400 font-medium"
          >
            Work Experience
          </a>
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-zinc-800/60 hover:text-orange-400 font-medium"
          >
            Featured Projects
          </a>
          <a
            href="#skills"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-zinc-800/60 hover:text-orange-400 font-medium"
          >
            Technical Stack
          </a>
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-zinc-800/60 hover:text-orange-400 font-medium"
          >
            About & Education
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-orange-400 font-medium"
          >
            Contact Transmission
          </a>
        </div>
      )}
    </nav>
  );
}
