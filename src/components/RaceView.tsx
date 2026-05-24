import { motion, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState, ChangeEvent } from "react";
import { playTypingSound, calculateWpm, calculateAccuracy } from "../utils";
import { generateWords } from "../data";
import { WordBankTheme, TypingLevel } from "../types";

interface RaceViewProps {
  duration: number; // in seconds (e.g., 15s, 30s, 60s)
  theme: WordBankTheme;
  level: TypingLevel;
  username: string;
  soundEnabled: boolean;
  keyboardVisualEnabled: boolean;
  onFinishRace: (wpm: number, accuracy: number, timeSpent: number, sessionFlow: number[]) => void;
  onQuit: () => void;
}

export default function RaceView({
  duration,
  theme,
  level,
  username,
  soundEnabled,
  keyboardVisualEnabled,
  onFinishRace,
  onQuit
}: RaceViewProps) {
  // Game states: 'countdown' | 'active' | 'finished'
  const [gameState, setGameState] = useState<'countdown' | 'active'>('countdown');
  const [countdown, setCountdown] = useState(3);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [streak, setStreak] = useState(42); // Seeded default starting streak matching Image 1

  // Typing states
  const [words, setWords] = useState<string[]>([]);
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [inputVal, setInputVal] = useState("");
  
  // Realtime metric trackers
  const [correctKeyCount, setCorrectKeyCount] = useState(0);
  const [totalKeyCount, setTotalKeyCount] = useState(0);
  const [realtimeWpm, setRealtimeWpm] = useState(0);
  const [realtimeAccuracy, setRealtimeAccuracy] = useState(100);

  // Velocity tracker for flow chart
  const [sessionFlow, setSessionFlow] = useState<number[]>([]);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const flowTimerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  // Initialize words on mount
  useEffect(() => {
    // Generate words based on chosen theme and selected difficulty level.
    // If the theme is "names", we make sure to inject the selected username as the absolute first word!
    if (theme === "names") {
      const generated = generateWords("names", 60, level);
      const cleaned = [username.toUpperCase(), ...generated.filter(w => w.toUpperCase() !== username.toUpperCase())];
      setWords(cleaned);
    } else {
      setWords(generateWords(theme, 80, level));
    }
  }, [theme, username, level]);

  // Handle countdown trigger
  useEffect(() => {
    if (gameState === 'countdown') {
      const counter = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(counter);
            setGameState('active');
            startTimeRef.current = Date.now();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(counter);
    }
  }, [gameState]);

  // Autofocus input field on game status shift
  useEffect(() => {
    if (gameState === 'active' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [gameState]);

  // Core gameplay countdown timer
  useEffect(() => {
    if (gameState === 'active') {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleRaceComplete(0); // Finished via timeout
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Velocity interval tracking every ~1.5s to generate checkpoints
      flowTimerRef.current = setInterval(() => {
        const elapsed = (Date.now() - startTimeRef.current) / 1000;
        setRealtimeWpm(currentWpm => {
          setSessionFlow(flow => [...flow, currentWpm]);
          return currentWpm;
        });
      }, 1500);

      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
        if (flowTimerRef.current) clearInterval(flowTimerRef.current);
      };
    }
  }, [gameState, correctKeyCount]);

  // Compute stats in real-time on keystroke
  useEffect(() => {
    if (gameState === 'active') {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      if (elapsed > 0) {
        const calculatedWpm = calculateWpm(correctKeyCount, elapsed);
        setRealtimeWpm(calculatedWpm);
      }
      setRealtimeAccuracy(calculateAccuracy(correctKeyCount, totalKeyCount));
    }
  }, [correctKeyCount, totalKeyCount, gameState]);

  // Formatter for time display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Complete game
  const handleRaceComplete = (forceTime?: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (flowTimerRef.current) clearInterval(flowTimerRef.current);

    const actualTimeSpent = forceTime || (Date.now() - startTimeRef.current) / 1000;
    const finalWpm = calculateWpm(correctKeyCount, actualTimeSpent);
    const finalAccuracy = calculateAccuracy(correctKeyCount, totalKeyCount);

    if (soundEnabled) {
      playTypingSound('finish');
    }

    // Handover results
    // Ensure session flow has at least some elements
    const finalizedFlow = sessionFlow.length > 0 ? sessionFlow : [finalWpm || 60, finalWpm || 70, finalWpm || 80, finalWpm || 90];
    onFinishRace(finalWpm, finalAccuracy, actualTimeSpent, finalizedFlow);
  };

  // Process text changes
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const currentWord = words[currentWordIdx] || "";
    
    // Check if user hit Space to submit the word
    if (val.endsWith(" ")) {
      const typedWord = val.trim();
      const isWordCorrect = typedWord === currentWord;

      setTotalKeyCount(prev => prev + currentWord.length + 1); // include space

      if (isWordCorrect) {
        setCorrectKeyCount(prev => prev + currentWord.length + 1);
        if (soundEnabled) playTypingSound('complete');
        setStreak(prev => prev + 1);
      } else {
        if (soundEnabled) playTypingSound('wrong');
        setStreak(0); // break streak
      }

      // Next word
      setCurrentWordIdx(prev => {
        const nextIdx = prev + 1;
        if (nextIdx >= words.length) {
          handleRaceComplete();
        }
        return nextIdx;
      });
      setInputVal("");
    } else {
      // Key by key typing checks (realtime highlight)
      setInputVal(val);
      const isLetterCorrect = currentWord.startsWith(val);

      if (val.length > inputVal.length) {
        // character was typed, not backspaced
        setTotalKeyCount(prev => prev + 1);
        if (isLetterCorrect) {
          setCorrectKeyCount(prev => prev + 1);
          if (soundEnabled) playTypingSound('correct');
        } else {
          if (soundEnabled) playTypingSound('wrong');
        }
      }
    }
  };

  const currentWord = words[currentWordIdx] || "";
  const isTypingError = inputVal.length > 0 && !currentWord.startsWith(inputVal);

  return (
    <div className="w-full max-w-xl px-container-margin mx-auto pt-6 pb-20 flex flex-col items-center justify-center min-h-[70vh]">
      
      <AnimatePresence mode="wait">
        {gameState === 'countdown' ? (
          /* PRE RE RACE COUNTDOWN VIEW */
          <motion.div
            key="countdown"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center justify-center text-center p-8 glass-panel rounded-2xl border border-white/10 w-full shadow-lg"
          >
            <span className="material-symbols-outlined text-brand-primary text-5xl mb-3 animate-bounce">alarm</span>
            <h2 className="text-sm font-mono tracking-widest text-[#b4c5ff] mb-1 uppercase font-semibold">TIME RACE STARTING</h2>
            <div className="text-7xl font-sans font-extrabold text-[#4ade80] my-6 select-none leading-none drop-shadow-[0_0_15px_rgba(74,225,118,0.3)]">
              {countdown === 0 ? "GO!" : countdown}
            </div>
            <p className="text-white/60 text-xs max-w-xs font-mono">
              Get ready to type theme <span className="text-brand-primary font-bold">{theme.toUpperCase()}</span> on <span className="text-[#4ade80] font-bold">{level.toUpperCase()}</span> level
            </p>
          </motion.div>
        ) : (
          /* ACTIVE SPEED RACE TYPING MODULE */
          <motion.div
            key="active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full flex flex-col"
          >
            {/* Header statistics bar (Image 1 Style) */}
            <div className="flex justify-between items-center w-full mb-8">
              <button 
                onClick={onQuit}
                className="z-10 flex items-center gap-1.5 text-xs font-mono text-white/70 hover:text-brand-tertiary transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
              >
                <span className="material-symbols-outlined text-xs">arrow_back</span>
                QUIT RACE
              </button>
              
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-mono font-extrabold px-3 py-1.5 rounded-full uppercase border shadow-sm ${
                  level === 'easy' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25 shadow-emerald-500/5' :
                  level === 'medium' ? 'text-blue-400 bg-blue-500/10 border-blue-500/25 shadow-blue-500/5' :
                  'text-rose-400 bg-rose-500/10 border-rose-500/25 shadow-rose-500/5'
                }`}>
                  {level}
                </span>
                <div className="bg-white/10 border border-white/10 text-[#4ade80] font-mono text-sm px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-[0_0_15px_rgba(74,225,118,0.15)]">
                  <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                  <span>{streak} Streak</span>
                </div>
              </div>
            </div>

            {/* Huge dynamic digital Clock timer (Image 1 Style) */}
            <div className="text-center w-full mb-10 select-none">
              <span className="text-xs font-mono tracking-[0.2em] text-white/50 block mb-1">TIME REMAINING</span>
              <div className="text-6xl md:text-7xl font-bold font-mono tracking-tight text-white font-extrabold select-none drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                {formatTime(timeLeft)}
              </div>
            </div>

            {/* Current Target Word Card (Image 1 Style) */}
            <div className="glass-panel text-white rounded-2xl p-6 border-b-4 border-[#2563eb] flex flex-col items-center justify-center text-center shadow-lg relative min-h-[140px] mb-6">
              <span className="text-xs font-mono tracking-widest text-white/50 opacity-60 mb-3 block">CURRENT WORD</span>
              
              {/* Target Word visual block */}
              <div className="font-sans text-3xl md:text-4xl font-extrabold text-white tracking-wide select-none transition-all duration-150 relative">
                {/* Visual letters highlights */}
                {words.length > 0 ? (
                  <div className="inline-block relative">
                    <span className="border-b-4 border-brand-primary pb-1.5 px-2 relative inline-block transition-colors">
                      {currentWord}
                    </span>
                  </div>
                ) : (
                  <span className="animate-pulse text-brand-primary/45 font-semibold">Loading...</span>
                )}
              </div>

              {/* Upcoming words quick ribbon */}
              <div className="mt-5 text-center text-xs text-white/40 font-mono opacity-40 uppercase truncate max-w-md w-full select-none">
                UPCOMING: {words.slice(currentWordIdx + 1, currentWordIdx + 4).join(" → ")}
              </div>
            </div>

            {/* Active input submission layout (Image 1 Style) */}
            <div className="relative w-full mb-10 group">
              <input
                ref={inputRef}
                type="text"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                value={inputVal}
                onChange={handleInputChange}
                className="opacity-0 absolute top-0 left-0 w-full h-full cursor-default"
                id="hidden-typing-input"
              />
              
              {/* Dummy styled text display block */}
              <div 
                onClick={() => inputRef.current?.focus()}
                className={`w-full glass-panel-interactive border-2 transition-all p-5 rounded-2xl text-xl text-center font-mono font-medium tracking-widest outline-none cursor-pointer flex items-center justify-center min-h-[64px] ${
                  isTypingError 
                    ? "border-brand-tertiary bg-red-500/10 text-brand-tertiary drop-shadow-[0_0_15px_rgba(255,178,185,0.15)]"
                    : "border-white/10 hover:border-[#b4c5ff] text-white"
                }`}
              >
                {inputVal ? (
                  <div className="flex items-center justify-center">
                    {/* Render typed text letter-by-letter with safety feedback */}
                    {inputVal.split("").map((char, index) => {
                      const expectedChar = currentWord[index];
                      const isCorrect = char === expectedChar;
                      return (
                        <span 
                          key={index} 
                          className={isCorrect ? "text-[#4ade80]" : "text-brand-tertiary underline bg-[#db2777]/20 px-0.5 rounded-sm"}
                        >
                          {char}
                        </span>
                      );
                    })}
                    {/* Pulsing blinking input prompt bar */}
                    <span className="w-0.5 h-6 bg-brand-primary ml-0.5 cursor-blink inline-block"></span>
                  </div>
                ) : (
                  <div className="text-white/40 select-none flex items-center justify-center gap-1">
                    <span>TYPE HERE</span>
                    <span className="w-0.5 h-6 bg-brand-primary ml-0.5 cursor-blink inline-block"></span>
                  </div>
                )}
              </div>
              
              <div className="text-center text-[11px] text-white/40 font-mono mt-2 select-none">
                Press <span className="bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">SPACEBAR</span> after each word to submit
              </div>
            </div>

            {/* Live Metrics footer row (Image 1 Style) */}
            <div className="grid grid-cols-2 gap-4 w-full">
              {/* Accuracy Live Badge */}
              <div className="glass-panel border-b-4 border-[#4ade80] p-4 rounded-xl flex items-center justify-between shadow-lg">
                <div>
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider block mb-0.5">ACCURACY</span>
                  <span className="text-2xl font-bold font-mono text-[#4ade80]">{realtimeAccuracy}%</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#4ade80]/15 flex items-center justify-center border border-[#4ade80]/30">
                  <span className="material-symbols-outlined text-[#4ade80] text-2xl font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>track_changes</span>
                </div>
              </div>

              {/* Speed WPM Live Badge */}
              <div className="glass-panel border-b-4 border-[#b4c5ff] p-4 rounded-xl flex items-center justify-between shadow-lg">
                <div>
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider block mb-0.5">WPM</span>
                  <span className="text-2xl font-bold font-mono text-[#b4c5ff]">{realtimeWpm}</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-brand-primary/15 flex items-center justify-center border border-brand-primary/30">
                  <span className="material-symbols-outlined text-[#b4c5ff] text-2xl font-bold">speed</span>
                </div>
              </div>
            </div>

            {/* Virtual Keyboard Highlights */}
            {keyboardVisualEnabled && (
              <div className="mt-8 pt-4 border-t border-outline-variant/20 select-none opacity-40 w-full hidden md:block">
                <div className="text-center text-[10px] font-mono uppercase tracking-wider mb-2 z-10 text-[#8d90a0]">Key Stroke Monitor</div>
                <div className="flex gap-1 justify-center">
                  {["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"].map((letter) => {
                    // Highlight key if it matches the first letter of our remaining typing input
                    const isActive = currentWord && currentWord.toUpperCase().startsWith(letter) && inputVal.length === 0;
                    return (
                      <div 
                        key={letter} 
                        className={`w-9 h-9 rounded flex items-center justify-center text-xs font-bold font-mono border transition-all duration-100 ${
                          isActive 
                            ? "bg-brand-secondary text-[#003915] border-brand-secondary scale-105" 
                            : "bg-[#2d3449]/50 text-on-surface-variant border-outline-variant/30"
                        }`}
                      >
                        {letter}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
