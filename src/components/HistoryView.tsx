import { motion } from "motion/react";
import { ResultRecord } from "../types";

interface HistoryViewProps {
  records: ResultRecord[];
  currentUsername: string;
  onReplayConfig: (theme: string, duration: number) => void;
}

export default function HistoryView({ records, currentUsername, onReplayConfig }: HistoryViewProps) {
  // Filter records specifically for this user
  const userRecords = records
    .filter(r => r.username.toLowerCase() === currentUsername.toLowerCase())
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); // descending by date

  // Calculations
  const totalRaces = userRecords.length;
  const avgWpm = totalRaces > 0 ? Math.round(userRecords.reduce((sum, r) => sum + r.wpm, 0) / totalRaces) : 0;
  const peakWpm = totalRaces > 0 ? Math.max(...userRecords.map(r => r.wpm)) : 0;
  const avgAccuracy = totalRaces > 0 ? parseFloat((userRecords.reduce((sum, r) => sum + r.accuracy, 0) / totalRaces).toFixed(1)) : 0;

  return (
    <div className="w-full max-w-2xl px-container-margin mx-auto pt-4 pb-20 flex flex-col">
      {/* Sleek Integrated Dashboard Header Console */}
      <div className="glass-panel border border-white/10 rounded-2xl p-6 mb-6 shadow-xl relative overflow-hidden">
        {/* Ambient top light effect */}
        <div className="absolute top-0 left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-[#4ade80]/40 to-transparent"></div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4ade80] text-xl">history</span>
              <h2 className="text-xl font-extrabold text-white tracking-tight">Performer Dossier</h2>
            </div>
            <p className="text-[10px] font-mono text-white/40 uppercase mt-1 tracking-widest font-semibold">
              Chronological log of completed sessions
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse"></span>
              <span>{totalRaces} speed runs logged</span>
            </div>
          </div>

          {/* Clean consolidated Stats block (No redundant terms) */}
          <div className="flex items-center gap-4 md:gap-6 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
            <div>
              <div className="text-[9px] font-mono text-white/40 uppercase tracking-wider font-bold">AVG WPM</div>
              <div className="text-lg md:text-xl font-extrabold text-[#b4c5ff] font-mono mt-0.5">{avgWpm}</div>
            </div>
            <div className="h-8 w-px bg-white/10"></div>
            <div>
              <div className="text-[9px] font-mono text-white/40 uppercase tracking-wider font-bold">PEAK SPEED</div>
              <div className="text-lg md:text-xl font-extrabold text-[#4ade80] font-mono mt-0.5">{peakWpm} <span className="text-[10px] font-normal text-white/40">wpm</span></div>
            </div>
            <div className="h-8 w-px bg-white/10"></div>
            <div>
              <div className="text-[9px] font-mono text-white/40 uppercase tracking-wider font-bold">ACCURACY</div>
              <div className="text-lg md:text-xl font-extrabold text-brand-tertiary font-mono mt-0.5">{avgAccuracy}%</div>
            </div>
          </div>
        </div>
      </div>

      {userRecords.length === 0 ? (
        <div className="glass-panel rounded-2xl border border-white/10 p-8 text-center text-white/60 shadow-lg">
          <span className="material-symbols-outlined text-4xl text-white/30 mb-2">keyboard_hide</span>
          <p className="font-mono text-sm uppercase text-white/40">No races completed yet.</p>
          <p className="text-xs text-white/40 opacity-60 mt-2 max-w-xs mx-auto">
            Head to the Race page and complete a speed test to compile reports.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {userRecords.map((record, index) => {
            const hasGoodSpeed = record.wpm >= 90;
            const hasGreatAccuracy = record.accuracy >= 98;
            
            return (
              <motion.div
                key={record.id || index}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="glass-panel hover:bg-white/10 border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md hover:border-brand-primary/40 transition-all duration-300"
              >
                {/* Visual feedback indicator and test descriptions */}
                <div className="flex gap-3">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center font-mono font-bold ${
                    hasGoodSpeed 
                      ? "bg-[#4ade80]/15 text-[#4ade80] border-[#4ade80]/30" 
                      : "bg-brand-primary-btn/15 text-brand-primary border-brand-primary/30"
                  }`}>
                    {record.wpm}
                  </div>
                  
                  <div>
                    <div className="font-bold text-sm text-white flex items-center gap-1.5 flex-wrap">
                      <span>WPM Session</span>
                      <span className="text-[9px] bg-white/10 border border-white/10 text-white/70 font-mono px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">
                        {record.mode}
                      </span>
                    </div>

                    <p className="text-[10px] font-mono text-white/40 uppercase mt-1 tracking-wider font-semibold">
                      TIME: {record.time}s • ACCURACY: {record.accuracy}% • DATE: {new Date(record.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Right controls trigger replay match or detail stats */}
                <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end border-t sm:border-0 border-white/10 pt-2.5 sm:pt-0">
                  <button
                    onClick={() => {
                      // replay configuration helper mapping
                      const themeMap: Record<string, string> = {
                        "live time test": "tech",
                        "names": "names",
                        "tech": "tech",
                        "quotes": "quotes",
                        "standard": "standard"
                      };
                      onReplayConfig(record.mode === "race" ? "tech" : "quotes", record.time > 30 ? 60 : 30);
                    }}
                    className="h-8 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white font-mono text-[10px] font-bold px-3 rounded-lg flex items-center gap-1 transition-all duration-200"
                  >
                    <span className="material-symbols-outlined text-sm">replay</span>
                    REPLAY CFG
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
