// components/VibeCoderStart.tsx
"use client";
import { motion } from "framer-motion";

export default function VibeCoderStart() {
  return (
    <div className="relative w-full h-screen bg-gray-950 flex flex-col items-center justify-center font-sans overflow-hidden border-b border-gray-800">
      
      {/* Background Neon "Flow" Effects */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-cyan-600 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 -right-40 w-80 h-80 bg-purple-600 rounded-full blur-[100px]" />
      </div>

      {/* 1. Neon Figure Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="z-10 mb-10 flex flex-col items-center"
      >
        <div className="p-8 border-2 rounded-full border-cyan-500/50 shadow-[0_0_60px_-5px_rgba(6,182,212,0.6)] relative">
          {/* Main Figure (Abstract Neo-Cyber Entity) */}
          <span className="text-[120px] filter drop-shadow-[0_0_15px_rgba(6,182,212,1)] opacity-90">
            🤖
          </span>
          {/* Integrated Technology Tags */}
          <div className="absolute top-2 -right-12 px-3 py-1 bg-green-500/20 text-green-300 font-mono text-xs rounded border border-green-500/30 shadow-[0_0_15px_rgba(74,222,128,0.5)]">Python</div>
          <div className="absolute top-1/2 left-[-110px] transform -translate-y-1/2 px-3 py-1 bg-blue-500/20 text-blue-300 font-mono text-xs rounded border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.5)]">React</div>
          <div className="absolute bottom-2 -right-8 px-3 py-1 bg-purple-500/20 text-purple-300 font-mono text-xs rounded border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.5)]">Next.js</div>
          <div className="absolute bottom-[-60px] left-[-30px] px-3 py-1 bg-cyan-500/20 text-cyan-300 font-mono text-xs rounded border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.5)]">C#/.NET</div>
        </div>
      </motion.div>

      {/* 2. Neon Title Animation */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
        className="z-10 text-center"
      >
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-300 to-purple-400 font-black filter drop-shadow-[0_0_20px_rgba(6,182,212,1)] opacity-95">
          THE VIBE CODER
        </h1>
        <p className="text-sm font-mono text-cyan-200 mt-4 opacity-70">
          *Nihal Sharma // Software Engineer // Full-Stack & Cloud Architecture*
        </p>
      </motion.div>

      {/* 3. Interactive Scroll Indicator */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 z-10 flex flex-col items-center gap-2 cursor-pointer text-cyan-300"
        onClick={() => {
          document.getElementById('portfolio-grid')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <p className="text-xs font-mono tracking-widest uppercase">SCROLL DOWN TO REVEAL</p>
        <div className="w-6 h-10 border-2 border-cyan-500/70 rounded-full flex justify-center p-1 relative shadow-[0_0_10px_rgba(6,182,212,0.5)]">
          <motion.div
            className="w-2 h-2 bg-cyan-400 rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </div>
  );
}