import { SnakeGame } from "@/src/components/SnakeGame";
import { MusicPlayer } from "@/src/components/MusicPlayer";
import { motion } from "motion/react";
import { DUMMY_TRACKS } from "@/src/types";

export default function App() {
  return (
    <div className="h-screen w-screen flex flex-col bg-[#050505] text-[#e0e0e0] font-sans overflow-hidden">
      {/* Header Section */}
      <header className="h-20 border-b-2 border-[#00f2ff] flex items-center justify-between px-10 bg-gradient-to-r from-[#0a0a0a] to-[#15151a] shadow-[0_4_20px_rgba(0,242,255,0.15)] relative z-20">
        <div className="font-mono text-2xl font-black tracking-[4px] text-[#00f2ff] [text-shadow:0_0_10px_#00f2ff]">
          SYNTH//SNAKE
        </div>
        
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 bg-[#ff00e5] rounded-full shadow-[0_0_8px_#ff00e5] animate-pulse" />
          <div>
            <span className="text-[11px] text-[#707080] uppercase block">Now Playing</span>
            <div className="text-sm font-bold">Neon Pulse - AI Dreamscape</div>
          </div>
        </div>
        
        <div className="text-[#707080] text-xs font-mono">v2.4.0-STABLE</div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 grid grid-cols-[280px_1fr_240px] gap-5 p-8 overflow-hidden">
        {/* Sidebar / Playlist */}
        <aside className="bg-[#0e0e12] border border-[#222] rounded p-5 flex flex-col gap-5">
          <div className="text-[12px] uppercase tracking-[2px] text-[#707080] border-b border-[#333] pb-2">
            Media Library
          </div>
          <ul className="space-y-2">
            {DUMMY_TRACKS.map((track, i) => (
              <li key={track.id} className={`p-3 rounded cursor-pointer border-l-3 transition-colors ${i === 0 ? 'bg-[#00f2ff]/5 border-[#00f2ff]' : 'border-transparent hover:bg-white/5'}`}>
                <span className="text-sm font-semibold block">{track.title}</span>
                <span className="text-[11px] text-[#707080]">{track.artist} • 3:42</span>
              </li>
            ))}
          </ul>
          
          <div className="mt-auto">
            <div className="text-[12px] uppercase tracking-[2px] text-[#707080] border-b border-[#333] pb-2 mb-4">
              Leaderboard
            </div>
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span>1. NEOMASTER</span>
                <span className="text-[#00f2ff]">45,200</span>
              </div>
              <div className="flex justify-between">
                <span>2. BIT_CRUSHER</span>
                <span className="text-[#00f2ff]">38,910</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Game Window */}
        <section className="bg-black border-2 border-[#222] rounded-lg relative flex items-center justify-center shadow-[inset_0_0_50px_rgba(0,0,0,1)] overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-50" />
          <div className="relative z-10">
            <SnakeGame />
          </div>
          <div className="absolute bottom-5 text-[#707080] text-[10px] font-mono">
            PRESS [SPACE] TO PAUSE SESSION
          </div>
        </section>

        {/* Right Panel / Stats */}
        <aside className="flex flex-col gap-5">
          <div className="bg-[#0e0e12] p-5 border border-[#222] rounded">
            <span className="text-[11px] text-[#707080] uppercase">Current Score</span>
            <span className="font-mono text-3xl text-[#00f2ff] block">01,240</span>
          </div>
          <div className="bg-[#0e0e12] p-5 border border-[#222] rounded">
            <span className="text-[11px] text-[#707080] uppercase">Multiplier</span>
            <span className="font-mono text-3xl text-[#ff00e5] block">x1.5</span>
          </div>
          <div className="bg-[#0e0e12] p-5 border border-[#222] rounded flex-1">
            <span className="text-[11px] text-[#707080] uppercase">Session Time</span>
            <span className="font-mono text-xl mt-2 block">00:12:44</span>
            <div className="mt-5 text-xs text-[#707080] leading-relaxed">
              High speed navigation enabled. Multiplier active while music rhythm matches movement.
            </div>
          </div>
        </aside>
      </main>

      {/* Footer / Media Controls */}
      <footer className="h-[100px] bg-[#0a0a0d] border-t border-[#222] grid grid-cols-[280px_1fr_240px] items-center px-8 relative">
        <div className="text-xs opacity-80">01:42 / 03:42</div>
        
        <div className="flex justify-center">
          <MusicPlayer />
        </div>

        <div className="flex items-center gap-3 text-[#707080] text-xs justify-end">
          <span>VOL</span>
          <div className="w-20 h-[3px] bg-[#333] relative">
            <div className="absolute w-[70%] h-full bg-[#e0e0e0]" />
          </div>
          <span>70%</span>
        </div>
        
        {/* Progress Bar at top of footer */}
        <div className="absolute top-[-2px] left-0 w-full h-1 bg-[#222]">
          <div className="h-full w-[45%] bg-[#00f2ff] shadow-[0_0_10px_#00f2ff]" />
        </div>
      </footer>
    </div>
  );
}
