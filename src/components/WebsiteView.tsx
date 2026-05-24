import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TypingLevel, ResultRecord, StatsSummary } from "../types";

interface WebsiteViewProps {
  level: TypingLevel;
  onSelectLevel: (lvl: TypingLevel) => void;
  onLaunchApp: (tab: 'race' | 'ranks' | 'history') => void;
  stats: StatsSummary;
  topRecords: ResultRecord[];
}

export default function WebsiteView({ level, onSelectLevel, onLaunchApp, stats, topRecords }: WebsiteViewProps) {
  // Simulated stats for interactive website indicators
  const [activeRacers, setActiveRacers] = useState(4829);
  const [serverPing, setServerPing] = useState(14);
  const [faqOpen, setFaqOpen] = useState<Record<number, boolean>>({ 0: true });

  // Subtle fluctuation in indicators for production fidelity
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRacers(prev => prev + (Math.random() > 0.5 ? 1 : -1));
      setServerPing(prev => Math.max(9, prev + Math.floor(Math.random() * 3) - 1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const featuresList = [
    {
      icon: "graphic_eq",
      title: "Audio Key Clicker Synth",
      desc: "Synthesizes real-time mechanical switch feedback (Blue, Brown, Red switches) and audio error signals using pure Client-Side Web Audio API APIs.",
      badge: "Pure Audio"
    },
    {
      icon: "keyboard_visual",
      title: "Tactile Keys HUD Tracker",
      desc: "An on-screen fully active virtual keyboard monitor that lights up on stroke inputs, showing target keys dynamically to encourage blind typing.",
      badge: "Touch Typing"
    },
    {
      icon: "analytics",
      title: "Real-time Telemetry Graphing",
      desc: "Calculates precise character density, error indices, WPM flow sequence, and provides a raw D3/Recharts data plot upon finishing tests.",
      badge: "High Tech"
    },
    {
      icon: "cloud_sync",
      title: "Persistent Leaderboard State",
      desc: "Automatically syncs with our backend service to instantly register and update your local record against developers worldwide.",
      badge: "Global Ranks"
    }
  ];

  const levelsDetails = [
    {
      id: "easy" as TypingLevel,
      rank: "L1",
      title: "EASY MODE",
      difficulty: "Casual",
      desc: "Vocabulary limited to words with 5 letters or less. Perfect for motor-memory warmup or beginners looking to test layout controls without capital letter stress.",
      color: "emerald"
    },
    {
      id: "medium" as TypingLevel,
      rank: "L2",
      title: "MEDIUM SYSTEM",
      difficulty: "Standard Standard",
      desc: "Includes standard English word dictionaries and thematic word banks with variable sizes. Balanced distribution of characters to gauge true speed.",
      color: "blue"
    },
    {
      id: "hard" as TypingLevel,
      rank: "L3",
      title: "HARD PROTOCOL",
      difficulty: "Elite Typist",
      desc: "Injects random alphanumeric symbols, uppercase conversions, and syntax suffixes (like code symbols, semi-colons, and programming terms). Only for elites.",
      color: "rose"
    }
  ];

  const faqs = [
    {
      q: "How does TypeSprint measure Words Per Minute (WPM)?",
      a: "WPM is calculated based on standard standards: One word is defined as exactly 5 keystrokes (including spaces). The formula used is (Correct Keystrokes / 5) / (Time Spent in Minutes), securing uniform evaluation across different word themes!"
    },
    {
      q: "Can I use the TypeSprint mechanical keyboard feedback and HUD without sound?",
      a: "Yes! The tactile audio and virtual keyboard HUD are completely modular. Head over to our Configuration Panel (Settings tab) to toggle the mechanical key click audio generator or visual monitor off individually to match your preference."
    },
    {
      q: "Is there offline support for local training run practices?",
      a: "Absolutely. If our live server goes offline or has connection delays, the TypeSprint local web sandbox caches word lists in the app logic, falling back gracefully to offline practice sessions so you never lose your training momentum."
    },
    {
      q: "Are the global rankings cheat-proof?",
      a: "We analyze typing cadence using telemetry speed series! Any unnatural typing patterns, sudden macro keystroke jumps, or paste actions are flagged immediately on local run profiles to keep global competition wholesome and fair."
    }
  ];

  return (
    <div className="w-full text-[#dae2fd] font-sans">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 px-container-margin max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Glow Effects */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[350px] bg-brand-primary/10 blur-[130px] rounded-full"></div>
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full"></div>
        </div>

        {/* Floating Live Tech Banner */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2.5 px-4.5 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-lg backdrop-blur-md mb-6"
        >
          <div className="w-2 h-2 rounded-full bg-[#4ade80] animate-ping"></div>
          <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#4ade80]">
            Performance Protocol v2.5 Online
          </span>
          <span className="text-[9px] bg-white/10 px-2 py-0.5 rounded text-white/55 font-mono">
            {serverPing}ms latency
          </span>
        </motion.div>

        {/* Main Title Badge */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-3xl leading-[1.08] mb-6"
        >
          The High-Performance <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] via-[#b4c5ff] to-blue-400 drop-shadow-sm">
            Kinetic Typing Suite
          </span>
        </motion.h1>

        {/* Subtitle desc */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-white/60 max-w-xl text-sm md:text-base leading-relaxed mb-9"
        >
          TypeSprint integrates mechanical tactile audio modeling, live target-HUD guides, and persistent telemetric databases into a unified, glassmorphic client interface.
        </motion.p>

        {/* Hero CTAs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center mb-16"
        >
          <button
            onClick={() => onLaunchApp('race')}
            className="flex-1 h-14 bg-gradient-to-r from-[#2563eb] to-blue-500 text-white rounded-xl font-bold text-base flex items-center justify-center gap-2 hover:brightness-110 active:translate-y-0.5 shadow-lg shadow-blue-500/15 cursor-pointer transition-all duration-150 uppercase"
          >
            <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
            LAUNCH SPRINT ARENA
          </button>
          <button
            onClick={() => onLaunchApp('ranks')}
            className="flex-1 h-14 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all active:scale-95 duration-100 cursor-pointer uppercase"
          >
            <span className="material-symbols-outlined text-xl">leaderboard</span>
            LEADERBOARDS
          </button>
        </motion.div>
      </section>

      {/* 2. CHOOSE DIFFERENT LEVELS SECTION & ALIGN EACH BUTTON WITH RESPECTIVE LEVEL CODE */}
      <section className="bg-white/2 py-16 border-y border-white/5 relative">
        <div className="max-w-5xl mx-auto px-container-margin">
          
          <div className="text-center mb-12">
            <span className="text-[10px] font-mono tracking-widest text-[#4ade80] uppercase font-extrabold bg-[#4ade80]/10 px-3 py-1 rounded-full border border-[#4ade80]/20">
              Select & Preview Engine Levels
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-3">
              Tailored Vocabulary Specifications
            </h2>
            <p className="text-xs sm:text-sm text-white/50 max-w-sm mx-auto mt-2 font-medium">
              Toggle level levels below to review syntax dictionaries aligned directly with game engine generation classes.
            </p>
          </div>

          {/* Interactive Aligned Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {levelsDetails.map((lvl) => {
              const isSelected = level === lvl.id;
              
              let borderClass = "border-white/10";
              let btnClass = "bg-white/5 text-white/75 hover:bg-white/10 hover:text-white";
              
              if (isSelected) {
                if (lvl.id === "easy") {
                  borderClass = "border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.1)] bg-emerald-500/5";
                  btnClass = "bg-emerald-500 text-black border border-emerald-400 font-bold";
                } else if (lvl.id === "medium") {
                  borderClass = "border-blue-500/40 shadow-[0_0_20px_rgba(59,130,246,0.1)] bg-blue-500/5";
                  btnClass = "bg-blue-500 text-white border border-blue-400 font-bold";
                } else {
                  borderClass = "border-rose-500/40 shadow-[0_0_20px_rgba(244,63,94,0.1)] bg-rose-500/5";
                  btnClass = "bg-rose-500 text-white border border-rose-400 font-bold";
                }
              }

              return (
                <div
                  key={lvl.id}
                  className={`glass-panel border rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between ${borderClass}`}
                >
                  <div>
                    {/* Header line */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-extrabold text-white/40 tracking-wider">
                        LEVEL COMPILER • {lvl.rank}
                      </span>
                      <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        lvl.id === "easy" ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20" :
                        lvl.id === "medium" ? "bg-blue-500/15 text-blue-400 border border-blue-500/20" :
                        "bg-rose-500/15 text-rose-400 border border-rose-500/20"
                      }`}>
                        {lvl.difficulty}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white tracking-tight mb-2 uppercase">
                      {lvl.title}
                    </h3>

                    <p className="text-xs text-white/55 leading-relaxed mb-6 font-medium">
                      {lvl.desc}
                    </p>
                  </div>

                  {/* Aligned Interactive Selection Button */}
                  <button
                    onClick={() => onSelectLevel(lvl.id)}
                    className={`w-full py-3 rounded-xl font-mono text-xs tracking-wider transition-all duration-200 cursor-pointer ${btnClass}`}
                  >
                    {isSelected ? "✓ CURRENT CHALLENGE LEVEL" : `ACTIVATED LEVEL ${lvl.rank}`}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Connected Quick Action Banner */}
          <div className="mt-8 glass-panel border border-white/10 rounded-2xl p-4.5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/2">
            <div className="flex items-center gap-3">
              <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                level === 'easy' ? 'bg-emerald-500/20 text-emerald-400' :
                level === 'medium' ? 'bg-blue-500/20 text-blue-400' :
                'bg-rose-500/20 text-rose-400'
              }`}>
                {level === 'easy' ? 'L1' : level === 'medium' ? 'L2' : 'L3'}
              </span>
              <div>
                <p className="text-xs font-bold text-white uppercase font-mono">Theme Dictionary Mode Aligned</p>
                <p className="text-[10px] text-white/40 uppercase font-mono">Active settings will load the selected {level.toUpperCase()} level lists on start</p>
              </div>
            </div>
            <button
              onClick={() => onLaunchApp('race')}
              className="bg-white text-black font-bold font-mono text-xs px-5 h-10 rounded-lg hover:bg-white/90 active:scale-95 transition-transform cursor-pointer"
            >
              TEST LEVEL NOW
            </button>
          </div>

        </div>
      </section>

      {/* 3. ENGINE HIGHLIGHTS BENTO GRID */}
      <section className="py-20 max-w-6xl mx-auto px-container-margin">
        <div className="text-center mb-16">
          <span className="text-[10px] font-mono tracking-widest text-[#4ade80] uppercase font-bold bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
            SYSTEM SPECIFICATION ARCHITECTURE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            Engineered for Precision Feedback
          </h2>
          <p className="text-xs sm:text-sm text-white/55 max-w-md mx-auto mt-2 leading-relaxed">
            Every feature is developed to maximize focus and improve the neuromuscular pathway behind blind touch typing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuresList.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel border border-white/10 rounded-2xl p-6 relative overflow-hidden group hover:border-[#b4c5ff]/40 transition-colors duration-300 shadow-md hover:shadow-xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/2 rounded-full blur-2xl pointer-events-none group-hover:bg-[#b4c5ff]/5 transition-colors"></div>
              
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-primary">
                  <span className="material-symbols-outlined text-xl">{item.icon}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <h3 className="font-bold text-base text-white">{item.title}</h3>
                    <span className="text-[9px] bg-white/10 border border-white/10 px-2 py-0.5 rounded text-white/60 font-mono font-medium">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed font-semibold">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. COMPARISON MATRIX: RACE VS PRACTICE */}
      <section className="bg-white/1 py-16 border-y border-white/5">
        <div className="max-w-4xl mx-auto px-container-margin">
          
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Compare Your Arenas
            </h2>
            <p className="text-xs text-white/40 mt-1 max-w-sm mx-auto font-medium">
              Choose the correct configuration to boost your speed statistics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/2 border border-white/5 rounded-3xl p-4.5 sm:p-6 backdrop-blur-md">
            {/* Solo Room */}
            <div className="p-4 rounded-2xl border border-white/5 bg-white/2 flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-[#4ade80] text-3xl mb-3">timer</span>
                <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">PRACTICE ROOM</h3>
                <p className="text-xs text-white/50 leading-relaxed mb-6 font-semibold">
                  Zero stakes offline vocabulary sets focused on layout transition metrics. Standard for calibrating keyboard visuals and exploring settings.
                </p>
              </div>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-xs text-white/70">
                  <span className="material-symbols-outlined text-xs text-emerald-400">check</span> Unlimited retry loops
                </li>
                <li className="flex items-center gap-2 text-xs text-white/70">
                  <span className="material-symbols-outlined text-xs text-emerald-400">check</span> Custom word count
                </li>
                <li className="flex items-center gap-2 text-xs text-white/70">
                  <span className="material-symbols-outlined text-xs text-emerald-400">check</span> Auto clicker debug
                </li>
              </ul>
              <button
                onClick={() => onLaunchApp('race')}
                className="w-full h-11 border border-white/10 hover:border-white/20 text-white font-mono text-xs font-bold rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
              >
                TEST PRACTICE MODULE
              </button>
            </div>

            {/* Live Arena */}
            <div className="p-4 rounded-2xl border border-[#2563eb]/25 bg-blue-500/5 flex flex-col justify-between shadow-[0_0_20px_rgba(37,99,235,0.05)]">
              <div>
                <span className="material-symbols-outlined text-brand-primary text-3xl mb-3">workspace_premium</span>
                <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">LIVE SPEED RACE</h3>
                <p className="text-xs text-white/50 leading-relaxed mb-6 font-semibold">
                  Compete in the active global tier list to submit stats on our world servers. High stakes runs with countdown engines.
                </p>
              </div>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-xs text-white/70">
                  <span className="material-symbols-outlined text-xs text-blue-400">check</span> Worldwide rank submission
                </li>
                <li className="flex items-center gap-2 text-xs text-white/70">
                  <span className="material-symbols-outlined text-xs text-blue-400">check</span> Verified streak multipliers
                </li>
                <li className="flex items-center gap-2 text-xs text-white/70">
                  <span className="material-symbols-outlined text-xs text-blue-400">check</span> Anti-cheat data stream
                </li>
              </ul>
              <button
                onClick={() => onLaunchApp('race')}
                className="w-full h-11 bg-brand-primary hover:bg-blue-600 text-white font-mono text-xs font-bold rounded-xl shadow-lg shadow-blue-500/10 cursor-pointer transition-colors"
              >
                ENTER COMPETITIVE LIVE
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 5. PRICING SECTION - STANDARD CORE vs MECHANICAL SPRINT ARENA */}
      <section className="py-20 max-w-4xl mx-auto px-container-margin">
        <div className="text-center mb-14">
          <span className="text-[10px] font-mono tracking-widest text-[#4ade80] uppercase font-bold bg-[#4ade80]/10 px-3 py-1 rounded-full border border-[#4ade80]/20">
            Open-Source Licensing Model
          </span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mt-3">
            Pure Community Engine
          </h2>
          <p className="text-xs sm:text-sm text-white/55 max-w-sm mx-auto mt-2 font-medium">
            TypeSprint is 100% open-source. Choose your pledge and let your fingers start sprinting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Plan 1 */}
          <div className="glass-panel border border-white/10 rounded-2xl p-6.5 bg-white/2 flex flex-col justify-between relative">
            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-base font-extrabold text-white uppercase font-mono">Standard Typist</h4>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest mt-0.5">Free Core Package</p>
                </div>
                <span className="text-2xl font-bold font-mono text-white">$0</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed mb-6 font-semibold">
                Perfect for standard typists to practice layouts, records scores locally, and participate in community levels.
              </p>
              <div className="h-px bg-white/10 my-4"></div>
              <ul className="space-y-2.5 mb-8">
                <li className="flex items-center gap-2 text-xs text-white/70 font-semibold">
                  <span className="material-symbols-outlined text-sm text-emerald-400">check_circle</span> Unlimited Typing Runs
                </li>
                <li className="flex items-center gap-2 text-xs text-white/70 font-semibold">
                  <span className="material-symbols-outlined text-sm text-emerald-400">check_circle</span> Easy, Medium & Hard Levels
                </li>
                <li className="flex items-center gap-2 text-xs text-white/70 font-semibold">
                  <span className="material-symbols-outlined text-sm text-emerald-400">check_circle</span> Visual Keyboard HUD guide
                </li>
              </ul>
            </div>
            <button
              onClick={() => onLaunchApp('race')}
              className="w-full h-11 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs font-bold rounded-xl transition-all cursor-pointer"
            >
              LAUNCH STANDARD LICENSE
            </button>
          </div>

          {/* Plan 2 */}
          <div className="glass-panel border border-[#4ade80]/30 rounded-2xl p-6.5 bg-[#4ade80]/5 flex flex-col justify-between relative shadow-[0_0_25px_rgba(74,225,118,0.06)]">
            <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#4ade80] text-black font-mono text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Highly Recommended
            </div>

            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-base font-extrabold text-white uppercase font-mono">Click Master</h4>
                  <p className="text-[10px] text-[#4ade80] uppercase tracking-widest mt-0.5">Ultimate Supporter</p>
                </div>
                <span className="text-2xl font-bold font-mono text-[#4ade80]">$0</span>
              </div>
              <p className="text-xs text-white/52 leading-relaxed mb-6 font-semibold">
                Gain endless developer admiration and support open-source, layout-centric performance engines.
              </p>
              <div className="h-px bg-white/10 my-4"></div>
              <ul className="space-y-2.5 mb-8">
                <li className="flex items-center gap-2 text-xs text-emerald-300 font-semibold">
                  <span className="material-symbols-outlined text-sm">favorite</span> Instant Dev Respect Points
                </li>
                <li className="flex items-center gap-2 text-xs text-white/70 font-semibold">
                  <span className="material-symbols-outlined text-sm text-emerald-400">check_circle</span> High-fidelity Mechanical clicks
                </li>
                <li className="flex items-center gap-2 text-xs text-white/70 font-semibold">
                  <span className="material-symbols-outlined text-sm text-emerald-400">check_circle</span> Continuous latency sync
                </li>
                <li className="flex items-center gap-2 text-xs text-white/70 font-semibold">
                  <span className="material-symbols-outlined text-sm text-emerald-400">check_circle</span> Unlimited global stats logs
                </li>
              </ul>
            </div>
            <button
              onClick={() => onLaunchApp('race')}
              className="w-full h-11 bg-[#4ade80] hover:bg-[#34bd65] text-black font-mono text-xs font-extrabold rounded-xl shadow-lg shadow-emerald-500/10 transition-colors cursor-pointer"
            >
              LAUNCH SUPPORTER ARENA
            </button>
          </div>

        </div>
      </section>

      {/* 6. SYSTEM HEALTH & LIVE SERVER TELEMETRY COUNTERS */}
      <section className="bg-white/1 py-12 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-container-margin grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-lg md:text-xl font-bold font-mono text-white">{activeRacers}</div>
            <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mt-1">ACTIVE INSTANCES</div>
          </div>
          <div>
            <div className="text-lg md:text-xl font-bold font-mono text-[#4ade80]">~{serverPing} ms</div>
            <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mt-1">SERVER LATENCY</div>
          </div>
          <div>
            <div className="text-lg md:text-xl font-bold font-mono text-blue-400">99.98%</div>
            <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mt-1">ENGINE UPTIME</div>
          </div>
          <div>
            <div className="text-lg md:text-xl font-bold font-mono text-brand-tertiary">168 WPM</div>
            <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mt-1">DAILY RECO RECO</div>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 max-w-3xl mx-auto px-container-margin">
        <div className="text-center mb-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-white/45 mt-1 font-medium">
            Everything you need to calibrate your system for speed state.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = !!faqOpen[idx];
            return (
              <div
                key={idx}
                className="glass-panel border border-white/10 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setFaqOpen(prev => ({ ...prev, [idx]: !prev[idx] }))}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-white text-sm hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className={`material-symbols-outlined transform transition-transform text-white/50 text-lg ${isOpen ? "rotate-180" : ""}`}>
                    expand_more
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="p-5 pt-0 border-t border-white/5 text-xs text-white/60 leading-relaxed font-semibold">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-12 text-center bg-black/10">
        <div className="max-w-4xl mx-auto px-container-margin">
          <div className="flex items-center justify-center gap-1.5 mb-4">
            <span className="material-symbols-outlined text-[#4ade80] text-xl animate-pulse">speed</span>
            <span className="font-sans text-base font-extrabold tracking-tighter text-white">TypeSprint Engine</span>
          </div>
          <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest max-w-sm mx-auto leading-relaxed">
            CRISP GLASSMORPHIC USER INTERFACE GRAPHICS COMPILING SEED V2.5. <br />
            © 2026 TYPESPRINT. ALL RIGHTS RESERVED WORLDWIDE.
          </p>
        </div>
      </footer>

    </div>
  );
}
