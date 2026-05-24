import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ResultRecord, StatsSummary, TypingLevel } from "../types";

interface HomeViewProps {
  stats: StatsSummary;
  level: TypingLevel;
  onSelectLevel: (lvl: TypingLevel) => void;
  onStartRace: () => void;
  onStartPractice: () => void;
  topRecords: ResultRecord[];
}

export default function HomeView({ stats, level, onSelectLevel, onStartRace, onStartPractice, topRecords }: HomeViewProps) {
  const [decorTextIndex, setDecorTextIndex] = useState(0);
  const decorQuote = "Swiftly typing across the digital landscape, accuracy becomes the true rhythm of efficiency.";
  
  // Custom automatic letter-by-letter typing animation for the decorative mock panel
  useEffect(() => {
    const interval = setInterval(() => {
      setDecorTextIndex(prev => {
        if (prev >= decorQuote.length) {
          return 0; // reset loop
        }
        return prev + 1;
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-4xl px-container-margin mx-auto pt-4 pb-20 flex flex-col items-center">
      
      {/* Hero Section */}
      <section className="relative w-full pt-6 pb-6 text-center">
        {/* Glow ambient decoration background */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute -top-[10%] left-1/2 -translate-x-1/2 w-full max-w-lg h-[400px] bg-primary-container/15 blur-[120px] rounded-full"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#00b954]/10 text-brand-secondary font-mono text-xs font-semibold uppercase tracking-wider mb-5 border border-brand-secondary/25 shadow-[0_0_15px_rgba(74,225,118,0.15)]">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-secondary mr-2 animate-ping"></span>
            LIVE SERVER READY
          </span>
          <h1 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface leading-[1.1] mb-4 max-w-xl mx-auto">
            Master the <span className="text-brand-primary drop-shadow-[0_0_10px_rgba(180,197,255,0.2)]">Speed</span> of Thought.
          </h1>
          <p className="text-on-surface-variant max-w-md mx-auto text-sm md:text-base leading-relaxed">
            Experience the ultimate flow state. Compete in real-time races or refine your accuracy in solo practice sessions.
          </p>
        </motion.div>

        {/* Level Selector Block */}
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="w-full max-w-md mx-auto mb-6 px-4"
        >
          <span className="text-[10px] font-mono tracking-widest text-white/50 block text-center mb-2 uppercase font-bold">
            Select Challenge Level
          </span>
          <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-md">
            <button
              onClick={() => onSelectLevel("easy")}
              className={`py-2 px-2.5 rounded-xl font-mono text-xs font-bold transition-all duration-200 flex flex-col items-center justify-center gap-1 cursor-pointer select-none ${
                level === "easy"
                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.15)]"
                  : "text-white/45 hover:text-white/80 hover:bg-white/5 border border-transparent"
              }`}
            >
              <span className="text-[9px] opacity-60 font-semibold uppercase">L1</span>
              <span>EASY</span>
            </button>
            <button
              onClick={() => onSelectLevel("medium")}
              className={`py-2 px-2.5 rounded-xl font-mono text-xs font-bold transition-all duration-200 flex flex-col items-center justify-center gap-1 cursor-pointer select-none ${
                level === "medium"
                  ? "bg-blue-500/15 text-blue-400 border border-blue-500/30 shadow-[0_0_12px_rgba(59,130,246,0.15)]"
                  : "text-white/45 hover:text-white/80 hover:bg-white/5 border border-transparent"
              }`}
            >
              <span className="text-[9px] opacity-60 font-semibold uppercase">L2</span>
              <span>MEDIUM</span>
            </button>
            <button
              onClick={() => onSelectLevel("hard")}
              className={`py-2 px-2.5 rounded-xl font-mono text-xs font-bold transition-all duration-200 flex flex-col items-center justify-center gap-1 cursor-pointer select-none ${
                level === "hard"
                  ? "bg-rose-500/15 text-rose-400 border border-rose-500/30 shadow-[0_0_12px_rgba(244,63,94,0.15)]"
                  : "text-white/45 hover:text-white/80 hover:bg-white/5 border border-transparent"
              }`}
            >
              <span className="text-[9px] opacity-60 font-semibold uppercase">L3</span>
              <span>HARD</span>
            </button>
          </div>
        </motion.div>

        {/* CTA Pair */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-10"
        >
          <button 
            id="btn-start-race"
            onClick={onStartRace}
            className="flex-1 h-14 bg-brand-primary-btn text-on-primary-container rounded-xl font-bold text-base md:text-lg flex items-center justify-center gap-2 hover:bg-blue-500 transition-all active:translate-y-1 shadow-[0_4px_0_#1e40af] hover:shadow-[0_2px_0_#1e40af] active:shadow-none duration-100 uppercase"
          >
            <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
            START RACE
          </button>
          
          <button 
            id="btn-quick-practice"
            onClick={onStartPractice}
            className="flex-1 h-14 bg-brand-surface-high hover:bg-[#2d3449] border border-outline-variant/30 text-on-surface rounded-xl font-bold text-base md:text-lg flex items-center justify-center gap-2 transition-transform active:scale-95 duration-100 uppercase"
          >
            <span className="material-symbols-outlined text-xl">timer</span>
            QUICK PRACTICE
          </button>
        </motion.div>
      </section>

      {/* Stats Bento Grid Section */}
      <section className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        
        {/* Global Ranks Card */}
        <div className="md:col-span-2 glass-panel rounded-2xl p-5 border border-white/10 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-on-surface flex items-center gap-2 text-white">
              <span className="material-symbols-outlined text-brand-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
              Global Ranks
            </h3>
            <span className="text-[10px] font-mono tracking-widest text-white/50 bg-white/5 px-2 py-1 rounded border border-white/10">TOP 4 TODAY</span>
          </div>
          
          <div className="space-y-2.5">
            {topRecords.slice(0, 4).map((record, index) => {
              // Extract initials
              const initials = record.username.substring(0, 2).toUpperCase();
              const colors = [
                "bg-brand-primary/20 text-brand-primary border-brand-primary/30",
                "bg-[#4ade80]/20 text-[#4ade80] border-[#4ade80]/30",
                "bg-brand-tertiary/20 text-brand-tertiary border-brand-tertiary/30",
                "bg-white/10 text-white/80 border-white/20"
              ];
              const avatarColorClass = colors[index % colors.length];
              const isUser = record.username.toLowerCase() === "ahetesham";

              return (
                <div 
                  key={record.id || index}
                  className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 border ${
                    isUser ? "border-brand-primary bg-white/10" : "border-white/5 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-5 text-center font-mono font-bold text-xs text-brand-primary/70">
                      {index + 1}
                    </span>
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-extrabold ${avatarColorClass}`}>
                      {initials}
                    </div>
                    <div>
                      <span className="font-semibold text-sm text-white flex items-center gap-1.5">
                        {record.username}
                        {isUser && <span className="text-[9px] bg-brand-primary-btn/40 text-brand-primary border border-brand-primary/20 px-1.5 py-0.5 rounded-full font-mono uppercase font-semibold">You</span>}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-bold text-[#4ade80] text-sm md:text-base">
                      {record.wpm} <span className="text-xs font-normal text-white/50 font-sans">WPM</span>
                    </div>
                    <div className="text-[10px] text-white/40 uppercase tracking-wider font-mono">
                      {record.accuracy}% ACC
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats Column */}
        <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
          {/* Accuracy Highlight Card */}
          <div className="glass-panel rounded-2xl p-4 border border-white/10 flex flex-col justify-between shadow-lg">
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-[#4ade80] text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>track_changes</span>
              <span className="text-[10px] text-[#4ade80] bg-[#4ade80]/15 px-2 py-0.5 rounded-full font-mono border border-[#4ade80]/20">STABLE</span>
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold text-white font-mono">{stats.avgAccuracy || 96}%</div>
              <div className="text-[10px] font-mono text-white/50 uppercase tracking-wider mt-0.5">AVG ACCURACY</div>
            </div>
          </div>

          {/* Streak Highlight Card */}
          <div className="glass-panel rounded-2xl p-4 border border-white/10 flex flex-col justify-between shadow-lg">
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-brand-tertiary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
              <span className="text-[10px] text-brand-tertiary bg-brand-tertiary/15 px-2 py-0.5 rounded-full font-mono border border-brand-tertiary/20">STREAK</span>
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold text-white font-mono">{stats.dayStreak || 12}</div>
              <div className="text-[10px] font-mono text-white/50 uppercase tracking-wider mt-0.5">DAY STREAK</div>
            </div>
          </div>
        </div>

      </section>

      {/* Decorative Interactive Typing Visual */}
      <section className="w-full">
        <div className="glass-panel rounded-2xl p-5 border border-white/10 relative overflow-hidden group shadow-lg">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-3xl rounded-full pointer-events-none"></div>
          
          <div className="font-mono text-base md:text-lg text-white/60 leading-relaxed select-none min-h-[72px]">
            <span className="text-[#4ade80] border-b border-[#4ade80]/40">
              {decorQuote.substring(0, decorTextIndex)}
            </span>
            <span className="border-l-2 border-brand-primary cursor-blink text-brand-primary"></span>
            <span className="opacity-40 text-white/30">
              {decorQuote.substring(decorTextIndex)}
            </span>
          </div>

          <div className="mt-4 flex gap-3">
            <div className="px-3 py-1 rounded-lg bg-brand-primary/10 border border-brand-primary/25 text-brand-primary font-mono text-xs font-semibold">
              68 WPM
            </div>
            <div className="px-3 py-1 rounded-lg bg-[#4ade80]/10 border border-[#4ade80]/25 text-[#4ade80] font-mono text-xs font-semibold">
              98.2% ACC
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
