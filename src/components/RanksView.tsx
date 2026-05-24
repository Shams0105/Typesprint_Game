import { motion } from "motion/react";
import { ReactNode } from "react";
import { ResultRecord } from "../types";

interface RanksViewProps {
  records: ResultRecord[];
  currentUsername: string;
}

export default function RanksView({ records, currentUsername }: RanksViewProps) {
  // Sort records descendingly by WPM first, then by accuracy
  const sortedRecords = [...records].sort((a, b) => b.wpm - a.wpm || b.accuracy - a.accuracy);

  return (
    <div className="w-full max-w-2xl px-container-margin mx-auto pt-4 pb-20 flex flex-col">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-brand-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
            Global Leaderboard
          </h2>
          <p className="text-xs font-mono text-white/50 mt-0.5 uppercase tracking-wide font-medium">TOP TYPISTS WORLDWIDE ON THE LIVE SERVER</p>
        </div>
        <div className="bg-white/5 border border-white/10 font-mono text-xs px-3 py-1 rounded-lg text-brand-primary w-fit shadow-sm">
          👨‍💻 {records.length} Active Racers
        </div>
      </div>

      {sortedRecords.length === 0 ? (
        <div className="glass-panel rounded-2xl border border-white/10 p-8 text-center text-white/60">
          <span className="material-symbols-outlined text-4xl text-white/30 animate-pulse mb-2">cloud_off</span>
          <p className="font-mono text-sm uppercase text-white/40 font-semibold">No ranks submitted yet.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {sortedRecords.map((record, index) => {
            const isTop3 = index < 3;
            // Avatar letter indices
            const initials = record.username.substring(0, 2).toUpperCase();
            
            // Highlight current player
            const isCurrentUser = record.username.toLowerCase() === currentUsername.toLowerCase();
            
            // Custom trophy or visual ranks tags
            let rankSymbol: ReactNode = index + 1;
            let rowBorderClass = "border-white/15";
            let bgClass = "bg-white/5 backdrop-blur-md";

            if (index === 0) {
              rankSymbol = <span className="text-yellow-400 font-extrabold text-lg">🥇</span>;
              rowBorderClass = "border-yellow-400/40 shadow-[0_0_15px_rgba(234,179,8,0.1)]";
              bgClass = "bg-yellow-500/10 backdrop-blur-md";
            } else if (index === 1) {
              rankSymbol = <span className="text-gray-300 font-extrabold text-lg">🥈</span>;
              rowBorderClass = "border-gray-300/40";
              bgClass = "bg-white/10 backdrop-blur-md";
            } else if (index === 2) {
              rankSymbol = <span className="text-amber-600 font-extrabold text-lg">🥉</span>;
              rowBorderClass = "border-amber-600/40";
              bgClass = "bg-amber-600/10 backdrop-blur-md";
            }

            if (isCurrentUser) {
              rowBorderClass = "border-brand-primary bg-white/15 shadow-[0_0_20px_rgba(37,99,235,0.2)]";
            }

            return (
              <motion.div
                key={record.id || index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.5) }}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all ${bgClass} ${rowBorderClass}`}
              >
                {/* Left Side placements and name metadata */}
                <div className="flex items-center gap-3">
                  <div className="w-8 flex items-center justify-center font-mono font-bold text-sm text-white/55">
                    {rankSymbol}
                  </div>
                  
                  {/* Circular Avatar Badge */}
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border bg-white/5 ${
                    isCurrentUser ? "text-brand-primary border-brand-primary" : "text-white/70 border-white/10"
                  }`}>
                    {initials}
                  </div>

                  <div>
                    <h4 className="font-bold text-sm md:text-base text-white flex items-center gap-1.5">
                      {record.username}
                      {isCurrentUser && (
                        <span className="text-[9px] bg-brand-primary text-black font-mono px-1.5 py-0.5 rounded-full uppercase font-bold tracking-wide">
                          You
                        </span>
                      )}
                    </h4>
                    
                    {/* Extra context metrics details (like practice mode vs live race and timeline) */}
                    <p className="text-[10px] text-white/40 font-mono mt-0.5 uppercase tracking-wide opacity-70">
                      {record.mode === "race" ? "Live Time Test" : "Practice Room"} • {new Date(record.date).toLocaleDateString(undefined, {month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'})}
                    </p>
                  </div>
                </div>

                {/* Right Side speed statistics tags */}
                <div className="flex items-center gap-5">
                  <div className="text-right">
                    <div className="font-mono text-[#4ade80] font-extrabold text-base md:text-lg drop-shadow-[0_0_8px_rgba(74,225,118,0.2)]">
                      {record.wpm} <span className="text-xs font-normal text-white/50 font-sans">WPM</span>
                    </div>
                    <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest mt-0.5 font-medium">
                      {record.accuracy}% Accuracy
                    </div>
                  </div>

                  {/* Flame Streak pill tag */}
                  {record.streak > 0 && (
                    <div className="bg-brand-tertiary/10 border border-brand-tertiary/20 px-2 py-1 rounded-lg flex items-center gap-1">
                      <span className="material-symbols-outlined text-brand-tertiary text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                      <span className="font-mono text-[10px] font-bold text-brand-tertiary">{record.streak}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
