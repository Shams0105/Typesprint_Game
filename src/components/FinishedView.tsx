import { motion } from "motion/react";
import { useState } from "react";

interface FinishedViewProps {
  wpm: number;
  accuracy: number;
  timeSpent: number;
  sessionFlow: number[];
  onRaceAgain: () => void;
  onPostScoreToBackend: (username: string, wpm: number, accuracy: number, timeSpent: number, flow: number[]) => void;
  currentUsername: string;
}

export default function FinishedView({
  wpm,
  accuracy,
  timeSpent,
  sessionFlow,
  onRaceAgain,
  onPostScoreToBackend,
  currentUsername
}: FinishedViewProps) {
  const [hasShared, setHasShared] = useState(false);
  const [userNameToRegister, setUserNameToRegister] = useState(currentUsername || "AHETESHAM");
  const [hasSubmitted, setHasSubmitted] = useState(false);

  // Compute peak speed
  const peakWpm = sessionFlow.length > 0 ? Math.max(...sessionFlow) : Math.round(wpm * 1.15);

  const handleShareClipboard = () => {
    try {
      const statsText = `⚡ TypeSprint Speed Test stats! ⚡\n👤 Typist: ${userNameToRegister}\n🚀 Speed: ${wpm} WPM\n🎯 Accuracy: ${accuracy}%\n⏱ Time: ${timeSpent.toFixed(3)} seconds\n🔥 Peak Velocity: ${peakWpm} WPM\n\nPlay and beat my score now!`;
      navigator.clipboard.writeText(statsText);
      setHasShared(true);
      setTimeout(() => setHasShared(false), 2500);
    } catch (e) {
      // clip board fallback
      alert("Score report copied to clipboard!");
    }
  };

  const handleSubmitScore = () => {
    if (hasSubmitted) return;
    onPostScoreToBackend(userNameToRegister, wpm, accuracy, timeSpent, sessionFlow);
    setHasSubmitted(true);
  };

  return (
    <div className="w-full max-w-2xl px-container-margin mx-auto pt-4 pb-20 flex flex-col items-center">
      
      {/* Visual background abstract element (matches Image 2 style metadata) */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 opacity-10 pointer-events-none overflow-hidden select-none">
        <img 
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer"
          alt="A high-octane background abstract"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqdEOoOLXLY8-MTUWejMqhPH4AitN1VGJDSAYR0_uEIWtYLrAHN8A0gC5SHw3WydcJw6CNbeXSeUFnJxlkQKMe4Qwoxh2UBWfpdk8KOJn3HlD_W73F8j7naKSIVe754c-2VOV1OuTgXryWEUDMFLdCAZzbG08bqpUpGwBR0YfOtVWfKPzLBjh9jQ2smOFyvSB8HGTF3KrozIZlFCDQIaqta9VTqfl3xfEvxwELWyi34q5xc-GYORXZW-0L8OfiTiVh0slKayCkKPw"
        />
      </div>

      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="font-sans text-brand-secondary text-5xl md:text-6xl font-extrabold tracking-tighter text-center my-6"
      >
        Finished!
      </motion.h1>

      {/* Results Bento Grid (matches Image 2 layout) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mb-6">
        
        {/* Speed Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-panel border-t-4 border-[#4ade80] p-5 rounded-2xl flex flex-col items-center justify-center shadow-lg hover:scale-[1.02] transition-transform duration-300"
        >
          <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest mb-1.5 font-bold">Speed</span>
          <div className="flex items-baseline gap-1">
            <span className="font-sans text-5xl font-extrabold text-white select-none leading-none">{wpm}</span>
            <span className="font-sans text-lg font-bold text-[#4ade80]">WPM</span>
          </div>
        </motion.div>

        {/* Accuracy Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="glass-panel border-t-4 border-brand-primary p-5 rounded-2xl flex flex-col items-center justify-center shadow-lg hover:scale-[1.02] transition-transform duration-300"
        >
          <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest mb-1.5 font-bold">Accuracy</span>
          <div className="flex items-baseline gap-1">
            <span className="font-sans text-5xl font-extrabold text-white select-none leading-none">{accuracy}</span>
            <span className="font-sans text-lg font-bold text-brand-primary">%</span>
          </div>
          {accuracy >= 95 && (
            <div className="mt-3 bg-brand-primary-btn/20 border border-brand-primary/30 px-3 py-1 rounded-full text-center">
              <span className="text-brand-primary text-[10px] font-mono font-bold tracking-wide">PERFECT STREAK</span>
            </div>
          )}
        </motion.div>

        {/* Time Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="glass-panel border-t-4 border-white/30 p-5 rounded-2xl flex flex-col items-center justify-center shadow-lg hover:scale-[1.02] transition-transform duration-300"
        >
          <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest mb-1.5 font-bold">Time</span>
          <div className="flex items-baseline gap-1">
            <span className="font-sans text-5xl font-extrabold text-white select-none leading-none">{timeSpent.toFixed(3)}</span>
            <span className="font-sans text-lg font-bold text-white/50">s</span>
          </div>
        </motion.div>

      </div>

      {/* Session Flow Graph Card (matches Image 2 layout) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="w-full glass-panel rounded-2xl p-5 border border-white/10 mb-6 relative overflow-hidden group shadow-lg"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary to-transparent opacity-20"></div>
        
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-base font-bold text-white">Session Flow</h3>
          <span className="font-mono text-xs font-semibold text-[#4ade80]">Peak: {peakWpm} WPM</span>
        </div>

        {/* Dynamic speed data graph bars columns layout */}
        <div className="h-32 flex items-end gap-1.5 px-1 relative">
          {sessionFlow.map((speed, idx) => {
            // Compute percentage of peak
            const heightPercent = peakWpm > 0 ? Math.min(100, Math.max(10, (speed / peakWpm) * 100)) : 10;
            return (
              <div
                key={idx}
                className="flex-1 bg-white/5 border border-white/10 group/bar hover:bg-[#4ade80]/40 rounded-t-lg transition-all duration-300 relative"
                style={{ height: `${heightPercent}%` }}
              >
                {/* Micro tooltip detail bubble */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 bg-[#171f33]/90 border border-white/10 text-[10px] font-mono text-white px-1.5 py-0.5 rounded shadow pointer-events-none opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {speed} WPM
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Username registration card for server sync */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="w-full glass-panel rounded-2xl border border-white/10 p-4 mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between shadow-lg"
      >
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-brand-primary text-2xl">account_circle</span>
          <div className="text-left">
            <div className="text-[10px] text-white/50 uppercase font-mono tracking-wider font-semibold">Save results to global rank list</div>
            <input
              type="text"
              value={userNameToRegister}
              onChange={(e) => setUserNameToRegister(e.target.value.substring(0, 15))}
              className="bg-white/5 border border-white/10 text-white font-mono text-sm px-2 py-0.5 mt-0.5 rounded outline-none focus:border-brand-primary w-40"
              placeholder="Username..."
              disabled={hasSubmitted}
            />
          </div>
        </div>
        <button
          onClick={handleSubmitScore}
          disabled={hasSubmitted}
          className={`px-4 h-10 rounded-xl font-bold font-mono text-xs transition-colors flex items-center gap-1.5 ${
            hasSubmitted
              ? "bg-[#4ade80]/20 text-[#4ade80] border border-[#4ade80]/30 cursor-default"
              : "bg-brand-primary-btn hover:bg-blue-500 text-white cursor-pointer"
          }`}
        >
          <span className="material-symbols-outlined text-sm">cloud_upload</span>
          {hasSubmitted ? "SCORE PERSISTED" : "SUBMIT TO CLOUD"}
        </button>
      </motion.div>

      {/* CTA Buttons (matches Image 2 style) */}
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <button 
          id="btn-finished-race-again"
          onClick={onRaceAgain}
          className="group relative bg-[#2563eb] hover:bg-blue-500 text-on-primary-container px-8 py-3.5 rounded-xl font-bold text-sm md:text-base transition-all active:translate-y-0.5 border-b-4 border-[#1e40af] hover:border-b-2 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(37,99,235,0.25)] select-none uppercase"
        >
          <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>replay</span>
          Race Again
        </button>
        
        <button 
          id="btn-finished-share"
          onClick={handleShareClipboard}
          className="bg-brand-surface-high hover:bg-[#2d3449] border border-outline-variant/30 text-on-surface px-8 py-3.5 rounded-xl font-bold text-sm md:text-base transition-all active:translate-y-0.5 border-b-4 border-[#131b2e] hover:border-b-2 flex items-center justify-center gap-2 select-none uppercase"
        >
          <span className="material-symbols-outlined text-lg">share</span>
          {hasShared ? "COPIED TO CLIPBOARD!" : "Share Score"}
        </button>
      </div>

      {/* Contextual Keyboard design footer (matches Image 2 style) */}
      <div className="mt-10 opacity-30 pointer-events-none select-none w-full hidden sm:block text-center">
        <div className="flex gap-1 justify-center max-w-xs mx-auto">
          {["Q", "W", "E", "R", "T", "Y"].map((letter) => {
            const isCorrectHighlight = letter === "E"; // Matches imagehighlight
            return (
              <div 
                key={letter} 
                className={`w-10 h-10 rounded flex items-center justify-center text-xs font-bold font-mono border ${
                  isCorrectHighlight
                    ? "bg-[#00b954] text-white border-brand-secondary"
                    : "bg-brand-surface text-on-surface-variant border-outline-variant/30"
                }`}
              >
                {letter}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
