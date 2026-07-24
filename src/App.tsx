import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, FileText } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InnerPlanetsSection from './components/InnerPlanetsSection';
import AboutSection from './components/AboutSection';
import ImpactSection from './components/ImpactSection';
import VoyagerContactSection from './components/VoyagerContactSection';

const TOTAL_FRAMES = 300;
const FRAME_NATURAL_WIDTH = 1920;
const FRAME_NATURAL_HEIGHT = 1080;

const getFramePath = (index: number) => {
  const frameNum = (index + 1).toString().padStart(6, '0');
  return `/frames/frame_${frameNum}.jpg`;
};

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const targetFrameRef = useRef<number>(0);
  const currentFrameRef = useRef<number>(0);
  const animFrameIdRef = useRef<number | null>(null);
  const lastPctRef = useRef<number>(-1);

  const [isAtHero, setIsAtHero] = useState<boolean>(true);
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [videoStyle, setVideoStyle] = useState<{ width: number; height: number; top: number; left: number }>({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
  });

  useEffect(() => {
    // Preload all 300 frames for the scroll animation
    const images: HTMLImageElement[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      images.push(img);
    }
    imagesRef.current = images;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Match exact frame dimensions & positioning for video overlay
      const isMobile = width < 768;
      let scale: number;
      let drawWidth: number;
      let drawHeight: number;
      let offsetX: number;
      let offsetY: number;

      if (isMobile) {
        scale = Math.max(width / FRAME_NATURAL_WIDTH, height / FRAME_NATURAL_HEIGHT);
        drawWidth = FRAME_NATURAL_WIDTH * scale;
        drawHeight = FRAME_NATURAL_HEIGHT * scale;
        offsetX = (width - drawWidth) * 0.65;
        offsetY = (height - drawHeight) / 2;
      } else {
        scale = Math.min(width / FRAME_NATURAL_WIDTH, height / FRAME_NATURAL_HEIGHT);
        drawWidth = FRAME_NATURAL_WIDTH * scale;
        drawHeight = FRAME_NATURAL_HEIGHT * scale;
        offsetX = width - drawWidth;
        offsetY = (height - drawHeight) / 2;
      }

      setVideoStyle({
        width: Math.round(drawWidth),
        height: Math.round(drawHeight),
        top: Math.round(offsetY),
        left: Math.round(offsetX),
      });
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const renderFrame = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      currentFrameRef.current += diff * 0.15;

      const frameToDraw = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(currentFrameRef.current))
      );

      const img = imagesRef.current[frameToDraw];
      let activeImg = img;

      if (!activeImg || !activeImg.complete || activeImg.naturalWidth === 0) {
        for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
          const prev = imagesRef.current[frameToDraw - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            activeImg = prev;
            break;
          }
          const next = imagesRef.current[frameToDraw + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            activeImg = next;
            break;
          }
        }
      }

      if (activeImg && activeImg.complete && activeImg.naturalWidth > 0) {
        const dpr = window.devicePixelRatio || 1;
        const width = window.innerWidth;
        const height = window.innerHeight;

        ctx.save();
        ctx.scale(dpr, dpr);

        const isMobile = width < 768;

        let scale: number;
        let drawWidth: number;
        let drawHeight: number;
        let offsetX: number;
        let offsetY: number;

        if (isMobile) {
          scale = Math.max(width / activeImg.naturalWidth, height / activeImg.naturalHeight);
          drawWidth = activeImg.naturalWidth * scale;
          drawHeight = activeImg.naturalHeight * scale;
          offsetX = (width - drawWidth) * 0.65;
          offsetY = (height - drawHeight) / 2;
        } else {
          scale = Math.min(width / activeImg.naturalWidth, height / activeImg.naturalHeight);
          drawWidth = activeImg.naturalWidth * scale;
          drawHeight = activeImg.naturalHeight * scale;
          offsetX = width - drawWidth;
          offsetY = (height - drawHeight) / 2;
        }

        // 1. Fill solid pitch black background
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, width, height);

        // 2. Draw active frame
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(activeImg, offsetX, offsetY, drawWidth, drawHeight);

        // 3. Adaptive background mask for mobile vs desktop
        if (isMobile) {
          const mobileOverlay = ctx.createLinearGradient(0, 0, 0, height);
          mobileOverlay.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
          mobileOverlay.addColorStop(0.25, 'rgba(0, 0, 0, 0.55)');
          mobileOverlay.addColorStop(0.75, 'rgba(0, 0, 0, 0.55)');
          mobileOverlay.addColorStop(1, 'rgba(0, 0, 0, 0.90)');

          ctx.fillStyle = mobileOverlay;
          ctx.fillRect(0, 0, width, height);
        } else {
          // Solid black covers 90px past frame edge to keep edge hidden while revealing more picture
          const solidBlackWidth = Math.max(width * 0.35, offsetX + 90);
          const fadeStart = solidBlackWidth - 10;
          const fadeEnd = Math.max(width * 0.58, offsetX + 420);

          // 1. Solid pitch black covering left text area and 90px past left frame edge
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, solidBlackWidth, height);

          // 2. Smooth feather gradient revealing space visuals
          const blackGrad = ctx.createLinearGradient(fadeStart, 0, fadeEnd, 0);
          blackGrad.addColorStop(0, '#000000');
          blackGrad.addColorStop(0.35, 'rgba(0, 0, 0, 0.75)');
          blackGrad.addColorStop(0.70, 'rgba(0, 0, 0, 0.20)');
          blackGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

          ctx.fillStyle = blackGrad;
          ctx.fillRect(fadeStart, 0, fadeEnd - fadeStart, height);
        }

        ctx.restore();
      }

      // Smooth real-time progress bar calculation bound to canvas frame rendering
      const curFrame = Math.round(currentFrameRef.current);
      const curPct = Math.min(100, Math.max(0, Math.round((curFrame / (TOTAL_FRAMES - 1)) * 100)));
      if (curPct !== lastPctRef.current) {
        lastPctRef.current = curPct;
        setScrollPercent(curPct);
      }

      animFrameIdRef.current = requestAnimationFrame(renderFrame);
    };

    animFrameIdRef.current = requestAnimationFrame(renderFrame);

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      // Toggle Hero Background Video vs Scroll Animation Canvas
      if (scrollTop < 120) {
        setIsAtHero(true);
      } else {
        setIsAtHero(false);
      }

      if (maxScroll <= 0) return;
      const scrollableProgress = Math.min(1, Math.max(0, (scrollTop - 120) / (maxScroll - 120)));
      targetFrameRef.current = scrollableProgress * (TOTAL_FRAMES - 1);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black font-sans selection:bg-orange-500/30 selection:text-orange-200 text-white overflow-x-hidden">
      {/* 300-Frame Scroll-Based Canvas Background */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 block"
      />

      {/* Hero Page Background Video (main heropage background.mp4) */}
      <div
        className={`fixed pointer-events-none z-[1] transition-opacity duration-700 ease-in-out ${isAtHero ? 'opacity-100' : 'opacity-0'
          }`}
        style={{
          width: `${videoStyle.width}px`,
          height: `${videoStyle.height}px`,
          top: `${videoStyle.top}px`,
          left: `${videoStyle.left}px`,
        }}
      >
        <video
          ref={videoRef}
          src="/hero-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </div>

      {/* Global Fixed Left-Side Balanced Gradient Overlay Across Whole Website */}
      <div
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[5]"
        style={{
          background: 'linear-gradient(to right, #000000 0%, #000000 32%, rgba(0,0,0,0.75) 48%, rgba(0,0,0,0.20) 65%, transparent 100%)',
        }}
      />

      {/* Futuristic Scroll Progress Bar Widget (Half Size on Mobile View Only) */}
      <div className="fixed bottom-16 right-4 sm:bottom-23 sm:right-8 z-[2] pointer-events-none flex flex-col justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2.5 bg-black/85 backdrop-blur-xl border border-orange-500/40 shadow-[0_0_15px_rgba(249,115,22,0.25)] rounded-xl sm:rounded-2xl min-w-[100px] sm:min-w-[180px] scale-90 sm:scale-100 origin-bottom-right">
        <div className="flex items-center justify-between gap-1.5 sm:gap-3 text-[9px] sm:text-[11px] font-mono tracking-wider">
          <span className="text-orange-400 font-semibold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse shrink-0" />
            <span className="hidden sm:inline">MISSION PROGRESS</span>
            <span className="sm:hidden uppercase">PROGRESS</span>
          </span>
          <span className="text-orange-300 font-bold">{scrollPercent}%</span>
        </div>

        {/* Glowing progress track */}
        <div className="w-full h-1 sm:h-1.5 bg-zinc-800/90 rounded-full overflow-hidden border border-zinc-700/60">
          <div
            className="h-full bg-gradient-to-r from-orange-600 via-orange-400 to-amber-300 rounded-full transition-all duration-150 shadow-[0_0_10px_rgba(249,115,22,0.8)]"
            style={{ width: `${Math.max(2, scrollPercent)}%` }}
          />
        </div>
      </div>

      {/* Portfolio Content Layer */}
      <div className="relative z-10 pointer-events-auto">
        <Navbar />

        <main>
          {/* Hero Section */}
          <Hero />

          {/* Technical Stack */}
          <InnerPlanetsSection />

          {/* About & Education */}
          <AboutSection />

          {/* Work Experience & Projects */}
          <ImpactSection />

          {/* Contact Section */}
          <VoyagerContactSection />
        </main>
      </div>
    </div>
  );
}
