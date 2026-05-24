import { motion } from "motion/react";
import { SettingsState, WordBankTheme } from "../types";

interface SettingsViewProps {
  settings: SettingsState;
  onUpdateSettings: (updater: Partial<SettingsState>) => void;
}

export default function SettingsView({ settings, onUpdateSettings }: SettingsViewProps) {
  
  const themes: { id: WordBankTheme; label: string; desc: string; icon: string }[] = [
    { 
      id: "names", 
      label: "Names & App", 
      desc: "Includes research username and high-octane related nouns",
      icon: "tag"
    },
    { 
      id: "tech", 
      label: "Syntax & Code", 
      desc: "Core programming commands, HTML tags, and loops",
      icon: "code"
    },
    { 
      id: "quotes", 
      label: "Motivational Prose", 
      desc: "Flowing visual paragraphs and thought experiments",
      icon: "format_quote"
    },
    { 
      id: "standard", 
      label: "Standard Prose", 
      desc: "Balanced prose and quick English sentences",
      icon: "menu_book"
    }
  ];

  const durations = [15, 30, 60];

  return (
    <div className="w-full max-w-xl px-container-margin mx-auto pt-4 pb-20 flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-brand-primary">settings</span>
          Configuration Panel
        </h2>
        <p className="text-xs font-mono text-white/50 uppercase mt-0.5 tracking-wide font-medium">ADJUST TYPING GAME ENGINE SETTINGS</p>
      </div>

      <div className="space-y-6">
        {/* Username Config */}
        <div className="glass-panel border border-white/10 rounded-2xl p-5 shadow-lg">
          <label className="block text-sm font-bold text-white uppercase font-mono tracking-wider mb-2">
            👤 Typist Name
          </label>
          <input
            id="settings-username-input"
            type="text"
            value={settings.username}
            onChange={(e) => onUpdateSettings({ username: e.target.value.substring(0, 16) })}
            className="w-full bg-white/5 border border-white/10 text-white font-mono text-base px-3 py-2.5 rounded-xl outline-none focus:border-brand-primary"
            placeholder="Type your username..."
          />
          <p className="text-[11px] text-white/40 font-mono mt-1.5 font-medium">
            This name will register with your speeds on the cloud global scoreboards.
          </p>
        </div>

        {/* Word Theme Selector */}
        <div className="glass-panel border border-white/10 rounded-2xl p-5 shadow-lg">
          <label className="block text-sm font-bold text-white uppercase font-mono tracking-wider mb-3">
            📚 Word Bank Theme
          </label>
          <div className="grid grid-cols-1 gap-2.5">
            {themes.map((theme) => {
              const isSelected = settings.wordBankTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  onClick={() => onUpdateSettings({ wordBankTheme: theme.id })}
                  className={`flex items-start text-left p-3.5 rounded-xl border transition-all duration-250 cursor-pointer ${
                    isSelected
                      ? "bg-[#2563eb]/20 border-brand-primary text-white"
                      : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:border-[#b4c5ff]/40"
                  }`}
                >
                  <span className={`material-symbols-outlined mr-3 text-lg mt-0.5 ${isSelected ? "text-brand-primary" : "text-white/40"}`}>
                    {theme.icon}
                  </span>
                  <div>
                    <div className="font-bold text-sm text-white flex items-center gap-1.5">
                      {theme.label}
                      {isSelected && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse inline-block"></span>
                      )}
                    </div>
                    <div className="text-xs text-white/50 opacity-70 mt-0.5 leading-relaxed font-semibold">{theme.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Challenge Level Selector */}
        <div className="glass-panel border border-white/10 rounded-2xl p-5 shadow-lg">
          <label className="block text-sm font-bold text-white uppercase font-mono tracking-wider mb-3">
            ⚡ CHALLENGE LEVEL
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'easy', label: 'EASY', selectClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.15)]' },
              { id: 'medium', label: 'MEDIUM', selectClass: 'bg-blue-500/15 text-blue-400 border-blue-500/30 shadow-[0_0_12px_rgba(59,130,246,0.15)]' },
              { id: 'hard', label: 'HARD', selectClass: 'bg-rose-500/15 text-rose-400 border-rose-500/30 shadow-[0_0_12px_rgba(244,63,94,0.15)]' },
            ].map((lvl) => {
              const isSelected = settings.level === lvl.id;
              return (
                <button
                  key={lvl.id}
                  onClick={() => onUpdateSettings({ level: lvl.id as any })}
                  className={`py-3 px-2 rounded-xl border flex flex-col items-center justify-center text-center transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? `${lvl.selectClass} border font-bold`
                      : "bg-white/5 border-white/10 text-white/50 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="font-mono text-[9px] opacity-60 uppercase mb-0.5">
                    {lvl.id === 'easy' ? 'LEVEL 1' : lvl.id === 'medium' ? 'LEVEL 2' : 'LEVEL 3'}
                  </span>
                  <span className="text-xs font-bold font-mono tracking-wider">{lvl.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Timer Duration Selector */}
        <div className="glass-panel border border-white/10 rounded-2xl p-5 shadow-lg">
          <label className="block text-sm font-bold text-white uppercase font-mono tracking-wider mb-3">
            ⏱ Test Duration
          </label>
          <div className="flex gap-2">
            {durations.map((duration) => {
              const isSelected = settings.duration === duration;
              return (
                <button
                  key={duration}
                  onClick={() => onUpdateSettings({ duration })}
                  className={`flex-1 py-3 px-4 font-mono font-bold text-sm rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#2563eb] text-white border-brand-primary shadow-[0_0_15px_rgba(37,99,235,0.3)]"
                      : "bg-white/5 border-white/10 text-white/50 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {duration} SECS
                </button>
              );
            })}
          </div>
        </div>

        {/* Modular Switches */}
        <div className="glass-panel border border-white/10 rounded-2xl p-5 shadow-lg space-y-4">
          <label className="block text-sm font-bold text-white uppercase font-mono tracking-wider border-b border-white/10 pb-2">
            🛠 Engine Variables
          </label>

          {/* Sound FX Switch */}
          <div className="flex items-center justify-between">
            <div>
              <div className="font-bold text-sm text-white">Mechanical Feedback Clicker</div>
              <div className="text-xs text-white/40 opacity-70 mt-0.5 font-medium">Synthesizes key click and error beeps</div>
            </div>
            <button
              onClick={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
              className={`w-12 h-6 rounded-full p-0.5 transition-colors focus:outline-none cursor-pointer ${
                settings.soundEnabled ? "bg-[#00b954]" : "bg-white/10 border border-white/10"
              }`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                settings.soundEnabled ? "translate-x-6" : "translate-x-0"
              }`} />
            </button>
          </div>

          {/* Keyboard Visual Feedback Monitor Switch */}
          <div className="flex items-center justify-between">
            <div>
              <div className="font-bold text-sm text-white">Target Key Monitor Keyboard</div>
              <div className="text-xs text-white/40 opacity-70 mt-0.5 font-medium">Displays virtual HUD keys visual indicator</div>
            </div>
            <button
              onClick={() => onUpdateSettings({ keyboardVisualEnabled: !settings.keyboardVisualEnabled })}
              className={`w-12 h-6 rounded-full p-0.5 transition-colors focus:outline-none cursor-pointer ${
                settings.keyboardVisualEnabled ? "bg-[#2563eb]" : "bg-white/10 border border-white/10"
              }`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                settings.keyboardVisualEnabled ? "translate-x-6" : "translate-x-0"
              }`} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
