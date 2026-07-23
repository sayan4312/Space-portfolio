import React from 'react';
import { Compass, Sparkles } from 'lucide-react';

interface MissionHUDProps {
  scrollProgress: number; // 0 to 1
  frameIndex: number; // 0 to 299
}

export const SCENE_STAGES = [
  {
    id: 1,
    time: '0:00–0:02',
    name: 'Birth of the Journey',
    subtitle: 'Sun Corona & Solar Flares',
    desc: 'Accelerating away from the glowing surface into deep space.',
    min: 0,
    max: 0.20,
  },
  {
    id: 2,
    time: '0:02–0:04',
    name: 'Inner Solar System',
    subtitle: 'Mercury, Venus & Earth Arc',
    desc: 'Whipping past inner worlds as space darkens.',
    min: 0.20,
    max: 0.40,
  },
  {
    id: 3,
    time: '0:04–0:06',
    name: 'Asteroid Belt Transit',
    subtitle: 'Orbital Swing & Debris Field',
    desc: 'Passing distant rocks and parallax debris.',
    min: 0.40,
    max: 0.60,
  },
  {
    id: 4,
    time: '0:06–0:08',
    name: 'Gas Giants Encounter',
    subtitle: 'Jupiter & Saturn Ring Skim',
    desc: 'Skimming just above Saturn rings toward the outer rim.',
    min: 0.60,
    max: 0.80,
  },
  {
    id: 5,
    time: '0:08–0:10',
    name: 'Beyond the Solar System',
    subtitle: 'Neptune & Voyager 1 Interstellar',
    desc: 'Drifting alongside Voyager 1 into infinite space.',
    min: 0.80,
    max: 1.0,
  },
];

export default function MissionHUD({ scrollProgress, frameIndex }: MissionHUDProps) {
  const currentStage = SCENE_STAGES.find(
    (stage) => scrollProgress >= stage.min && scrollProgress <= stage.max
  ) || SCENE_STAGES[0];

  const pct = Math.round(scrollProgress * 100);

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden lg:flex items-center gap-4 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-3 shadow-2xl text-xs">
      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400">
        <Compass size={20} className="animate-spin-slow" />
      </div>

      <div className="flex flex-col gap-0.5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-orange-400">
            {currentStage.time} • Scene {currentStage.id}
          </span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono">
            Frame {(frameIndex + 1).toString().padStart(3, '0')}/300
          </span>
        </div>
        <div className="font-semibold text-white text-sm tracking-tight flex items-center gap-1.5">
          {currentStage.name}
          <Sparkles size={12} className="text-orange-400 inline" />
        </div>
        <div className="text-[11px] text-zinc-400">
          {currentStage.subtitle}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="ml-4 pl-4 border-l border-zinc-800/80 flex flex-col items-end gap-1">
        <span className="text-xs font-mono font-bold text-white">{pct}%</span>
        <div className="w-20 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-150"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
