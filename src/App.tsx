import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, FileText } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InnerPlanetsSection from './components/InnerPlanetsSection';
import AboutSection from './components/AboutSection';
import ImpactSection from './components/ImpactSection';
import VoyagerContactSection from './components/VoyagerContactSection';

const TOTAL_FRAMES_DESKTOP = 300;
const TOTAL_FRAMES_MOBILE = 240;
const FRAME_NATURAL_WIDTH = 1920;
const FRAME_NATURAL_HEIGHT = 1080;

const getDesktopFramePath = (index: number) => {
  const frameNum = (index + 1).toString().padStart(6, '0');
  return `/frames/frame_${frameNum}.jpg`;
};

const getMobileFramePath = (index: number) => {
  const frameNum = (index + 1).toString().padStart(6, '0');
  return `/mobile_frames/frame_${frameNum}.jpg`;
};

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const desktopImagesRef = useRef<HTMLImageElement[]>([]);
  const mobileImagesRef = useRef<HTMLImageElement[]>([]);
  const targetFrameRef = useRef<number>(0);
  const currentFrameRef = useRef<number>(0);
  const animFrameIdRef = useRef<number | null>(null);
  const lastPctRef = useRef<number>(-1);
  const isMobileRef = useRef<boolean>(false);

  const [isAtHero, setIsAtHero] = useState<boolean>(true);
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [videoStyle, setVideoStyle] = useState<{ width: number; height: number; top: number; left: number }>({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
  });

  useEffect(() => {
    // Preload Desktop 300 frames
    const desktopImages: HTMLImageElement[] = [];
    for (let i = 0; i < TOTAL_FRAMES_DESKTOP; i++) {
      const img = new Image();
      img.src = getDesktopFramePath(i);
      desktopImages.push(img);
    }
    desktopImagesRef.current = desktopImages;

    // Preload Mobile 240 frames
    const mobileImages: HTMLImageElement[] = [];
    for (let i = 0; i < TOTAL_FRAMES_MOBILE; i++) {
      const img = new Image();
      img.src = getMobileFramePath(i);
      mobileImages.push(img);
    }
    mobileImagesRef.current = mobileImages;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;
      isMobileRef.current = width < 768;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Match exact frame dimensions & positioning for video overlay
      const isMobile = isMobileRef.current;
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
      const isMobile = isMobileRef.current;
      const totalFrames = isMobile ? TOTAL_FRAMES_MOBILE : TOTAL_FRAMES_DESKTOP;
      const activeImages = isMobile ? mobileImagesRef.current : desktopImagesRef.current;

      const diff = targetFrameRef.current - currentFrameRef.current;
      currentFrameRef.current += diff * 0.15;

      const frameToDraw = Math.min(
        totalFrames - 1,
        Math.max(0, Math.round(currentFrameRef.current))
      );

      const img = activeImages[frameToDraw];
      let activeImg = img;

      if (!activeImg || !activeImg.complete || activeImg.naturalWidth === 0) {
        for (let offset = 1; offset < totalFrames; offset++) {
          const prev = activeImages[frameToDraw - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            activeImg = prev;
            break;
          }
          const next = activeImages[frameToDraw + offset];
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

        if (isMobile) {
          // Mobile Frame Rendering - Aligned to Right with Left Gradient Overlay
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, width, height);

          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';

          // Fit height and align right side of frame to right edge of screen
          const scale = Math.max(height / activeImg.naturalHeight, (width / activeImg.naturalWidth) * 0.95);
          const drawWidth = activeImg.naturalWidth * scale;
          const drawHeight = activeImg.naturalHeight * scale;
          const offsetX = width - drawWidth; // Pin to right side of screen
          const offsetY = (height - drawHeight) / 2;

          ctx.drawImage(activeImg, offsetX, offsetY, drawWidth, drawHeight);

          // Black Gradient Overlay on the left side for readability and smooth frame edge transition
          const solidBlackWidth = width * 0.30;
          const fadeEnd = width * 0.82;

          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, solidBlackWidth, height);

          const mobileGrad = ctx.createLinearGradient(solidBlackWidth - 1, 0, fadeEnd, 0);
          mobileGrad.addColorStop(0, '#000000');
          mobileGrad.addColorStop(0.35, 'rgba(0, 0, 0, 0.75)');
          mobileGrad.addColorStop(0.70, 'rgba(0, 0, 0, 0.25)');
          mobileGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

          ctx.fillStyle = mobileGrad;
          ctx.fillRect(solidBlackWidth - 1, 0, fadeEnd - solidBlackWidth + 1, height);
        } else {
          // PC Desktop Frame Rendering (UNTOUCHED ORIGINAL LOGIC)
          const scale = Math.min(width / activeImg.naturalWidth, height / activeImg.naturalHeight);
          const drawWidth = activeImg.naturalWidth * scale;
          const drawHeight = activeImg.naturalHeight * scale;
          const offsetX = width - drawWidth;
          const offsetY = (height - drawHeight) / 2;

          // 1. Fill solid pitch black background
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, width, height);

          // 2. Draw active frame
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(activeImg, offsetX, offsetY, drawWidth, drawHeight);

          // 3. Desktop feather mask
          const solidBlackWidth = Math.max(width * 0.35, offsetX + 90);
          const fadeStart = solidBlackWidth - 10;
          const fadeEnd = Math.max(width * 0.58, offsetX + 420);

          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, solidBlackWidth, height);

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

      // Progress bar calculation
      const curFrame = Math.round(currentFrameRef.current);
      const curPct = Math.min(100, Math.max(0, Math.round((curFrame / (totalFrames - 1)) * 100)));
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

      if (scrollTop < 120) {
        setIsAtHero(true);
      } else {
        setIsAtHero(false);
      }

      if (maxScroll <= 0) return;
      const isMobile = isMobileRef.current;
      const totalFrames = isMobile ? TOTAL_FRAMES_MOBILE : TOTAL_FRAMES_DESKTOP;
      const scrollableProgress = Math.min(1, Math.max(0, (scrollTop - 120) / (maxScroll - 120)));
      targetFrameRef.current = scrollableProgress * (totalFrames - 1);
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
        className={`fixed pointer-events-none z-[1] transition-opacity duration-700 ease-in-out ${
          isAtHero ? 'opacity-100' : 'opacity-0'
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

      {/* Futuristic Scroll Progress Bar Widget */}
      <div className="fixed bottom-23 right-8 z-40 pointer-events-none flex flex-col justify-center gap-1.5 px-4 py-2.5 bg-black/85 backdrop-blur-xl border border-orange-500/40 shadow-[0_0_20px_rgba(249,115,22,0.25)] rounded-2xl min-w-[180px]">
        <div className="flex items-center justify-between gap-3 text-[11px] font-mono tracking-wider">
          <span className="text-orange-400 font-semibold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            MISSION PROGRESS
          </span>
          <span className="text-orange-300 font-bold">{scrollPercent}%</span>
        </div>

        {/* Glowing progress track */}
        <div className="w-full h-1.5 bg-zinc-800/90 rounded-full overflow-hidden border border-zinc-700/60">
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
