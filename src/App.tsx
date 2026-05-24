import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SettingsState, ResultRecord, StatsSummary } from "./types";
import WebsiteView from "./components/WebsiteView";
import HomeView from "./components/HomeView";
import RaceView from "./components/RaceView";
import FinishedView from "./components/FinishedView";
import RanksView from "./components/RanksView";
import HistoryView from "./components/HistoryView";
import SettingsView from "./components/SettingsView";

export default function App() {
  // Navigation Tabs: 'website' | 'race' | 'ranks' | 'history' | 'settings'
  const [activeTab, setActiveTab] = useState<'website' | 'race' | 'ranks' | 'history' | 'settings'>('website');
  
  // Game states: 'home' | 'active' | 'finished'
  const [gameRoute, setGameRoute] = useState<'home' | 'active' | 'finished'>('home');

  // Config parameters
  const [settings, setSettings] = useState<SettingsState>({
    username: "AHETESHAM", // Initialized to match screenshot
    duration: 30, // standard duration
    wordBankTheme: "names", // matching Image 1
    soundEnabled: true,
    keyboardVisualEnabled: true,
    level: "medium"
  });

  // Client data states
  const [dbRecords, setDbRecords] = useState<ResultRecord[]>([]);
  const [userStats, setUserStats] = useState<StatsSummary>({
    globalRank: 1,
    peakWpm: 0,
    avgAccuracy: 0,
    dayStreak: 0,
    totalSessions: 0
  });

  // Results of the latest race
  const [latestResult, setLatestResult] = useState<{
    wpm: number;
    accuracy: number;
    timeSpent: number;
    sessionFlow: number[];
  }>({
    wpm: 112,
    accuracy: 100,
    timeSpent: 5.432,
    sessionFlow: [80, 95, 90, 105, 112, 110, 124, 112]
  });

  // Fetch results and stats from the Express backend
  const refreshBackendData = async () => {
    try {
      const resultsRes = await fetch("/api/results");
      if (resultsRes.ok) {
        const data = await resultsRes.json();
        setDbRecords(data);
      }

      const statsRes = await fetch(`/api/stats?username=${encodeURIComponent(settings.username)}`);
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setUserStats(statsData);
      }
    } catch (e) {
      console.warn("Backend unavailable or booting. Utilizing seed local values.", e);
    }
  };

  // Refresh backend records on load or settings changes
  useEffect(() => {
    refreshBackendData();
  }, [settings.username]);

  // Sync state with settings mutations
  const handleUpdateSettings = (updater: Partial<SettingsState>) => {
    setSettings(prev => ({ ...prev, ...updater }));
  };

  // Callback when a race finishes
  const handleFinishRace = (wpm: number, accuracy: number, timeSpent: number, sessionFlow: number[]) => {
    setLatestResult({
      wpm,
      accuracy,
      timeSpent,
      sessionFlow
    });
    setGameRoute('finished');
  };

  // Callback when score is posted to cloud rank server
  const handlePostScoreToBackend = async (
    username: string,
    wpm: number,
    accuracy: number,
    timeSpent: number,
    flow: number[]
  ) => {
    try {
      const response = await fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          wpm,
          accuracy,
          time: timeSpent,
          streak: userStats.dayStreak + 1, // increment current streak on save
          peakWpm: Math.max(...flow, wpm),
          sessionFlow: flow,
          mode: "race"
        })
      });
      if (response.ok) {
        refreshBackendData();
      }
    } catch (e) {
      console.error("Failed to post score to Express server", e);
    }
  };

  // Navigation handlers
  const handleStartRace = () => {
    setGameRoute('active');
  };

  const handleStartPractice = () => {
    // Quick practice room uses Motivational Quote theme and sets standard 30s constraints
    setSettings(prev => ({
      ...prev,
      wordBankTheme: "quotes",
      duration: 30
    }));
    setGameRoute('active');
  };

  const handleReplayWithConfig = (theme: string, duration: number) => {
    setSettings(prev => ({
      ...prev,
      wordBankTheme: theme as any,
      duration
    }));
    setActiveTab('race');
    setGameRoute('active');
  };

  // Helper letter for avatar tag
  const userInitials = settings.username.substring(0, 2).toUpperCase() || "AH";

  return (
    <div className="bg-[#0b1326] min-h-screen text-[#dae2fd] font-sans antialiased flex flex-col selection:bg-brand-primary-btn/30 selection:text-brand-primary">
      
      {/* Top Application Header Bar */}
      <header className="fixed top-0 w-full z-40 bg-white/5 backdrop-blur-lg border-b border-white/10 flex justify-between items-center px-4 md:px-8 h-16 shadow-lg">
        {/* Brand Logo and Title */}
        <div 
          onClick={() => {
            setActiveTab('website');
          }}
          className="flex items-center gap-1.5 transition-transform active:scale-95 duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[#4ade80] text-2xl font-bold animate-pulse">speed</span>
          <span className="font-sans text-xl font-extrabold tracking-tighter text-white">TypeSprint</span>
        </div>

        {/* Desktop navigation tags */}
        <nav className="hidden md:flex gap-1 items-center">
          {[
            { id: 'website', label: 'Website', icon: 'explore' },
            { id: 'race', label: 'Race', icon: 'keyboard' },
            { id: 'ranks', label: 'Ranks', icon: 'leaderboard' },
            { id: 'history', label: 'History', icon: 'history' },
            { id: 'settings', label: 'Settings', icon: 'settings' }
          ].map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  if (tab.id === 'race') setGameRoute('home');
                }}
                className={`font-mono text-xs font-bold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer hover:bg-white/10 ${
                  isSelected 
                    ? "text-[#4ade80] bg-white/10 border border-white/20" 
                    : "text-white/60 hover:text-white"
                }`}
              >
                <span className="material-symbols-outlined text-sm">{tab.icon}</span>
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* User profile avatar bubble */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:block text-right">
            <div className="text-[10px] font-mono font-bold text-[#4ade80]">ACTIVE PROTOCOL</div>
            <div className="text-xs font-mono font-bold text-white truncate max-w-28">{settings.username}</div>
          </div>
          <button 
            onClick={() => setActiveTab('settings')}
            className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xs font-extrabold text-[#4ade80] hover:bg-white/25 transition-colors cursor-pointer"
          >
            {userInitials}
          </button>
        </div>
      </header>

      {/* Main Container Area */}
      <main className="flex-grow pt-20 pb-28 kinetic-bg min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${gameRoute}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="w-full h-full"
          >
            {/* View Switching */}
            {activeTab === 'website' && (
              <WebsiteView
                level={settings.level}
                onSelectLevel={(lvl) => setSettings(prev => ({ ...prev, level: lvl }))}
                onLaunchApp={(targetTab) => {
                  setActiveTab(targetTab);
                  if (targetTab === 'race') {
                    setGameRoute('home');
                  }
                }}
                stats={{
                  globalRank: userStats.globalRank,
                  peakWpm: userStats.peakWpm || latestResult.wpm,
                  avgAccuracy: userStats.avgAccuracy || latestResult.accuracy,
                  dayStreak: userStats.dayStreak || 12,
                  totalSessions: userStats.totalSessions
                }}
                topRecords={dbRecords}
              />
            )}

            {activeTab === 'race' && (
              <>
                {gameRoute === 'home' && (
                  <HomeView
                    stats={{
                      globalRank: userStats.globalRank,
                      peakWpm: userStats.peakWpm || latestResult.wpm,
                      avgAccuracy: userStats.avgAccuracy || latestResult.accuracy,
                      dayStreak: userStats.dayStreak || 12,
                      totalSessions: userStats.totalSessions
                    }}
                    level={settings.level}
                    onSelectLevel={(lvl) => setSettings(prev => ({ ...prev, level: lvl }))}
                    onStartRace={handleStartRace}
                    onStartPractice={handleStartPractice}
                    topRecords={dbRecords}
                  />
                )}
                {gameRoute === 'active' && (
                  <RaceView
                    duration={settings.duration}
                    theme={settings.wordBankTheme}
                    level={settings.level}
                    username={settings.username}
                    soundEnabled={settings.soundEnabled}
                    keyboardVisualEnabled={settings.keyboardVisualEnabled}
                    onFinishRace={handleFinishRace}
                    onQuit={() => setGameRoute('home')}
                  />
                )}
                {gameRoute === 'finished' && (
                  <FinishedView
                    wpm={latestResult.wpm}
                    accuracy={latestResult.accuracy}
                    timeSpent={latestResult.timeSpent}
                    sessionFlow={latestResult.sessionFlow}
                    onRaceAgain={handleStartRace}
                    onPostScoreToBackend={handlePostScoreToBackend}
                    currentUsername={settings.username}
                  />
                )}
              </>
            )}

            {activeTab === 'ranks' && (
              <RanksView records={dbRecords} currentUsername={settings.username} />
            )}

            {activeTab === 'history' && (
              <HistoryView 
                records={dbRecords} 
                currentUsername={settings.username} 
                onReplayConfig={handleReplayWithConfig}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView 
                settings={settings} 
                onUpdateSettings={handleUpdateSettings} 
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Sticky Navigation Footer Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-40 bg-white/5 backdrop-blur-md border-t border-white/10 flex justify-around items-center px-2 pb-4 pt-2.5 shadow-[0_-4px_15px_rgba(0,0,0,0.5)] rounded-t-2xl">
        {[
          { id: 'website', label: 'Home', icon: 'explore' },
          { id: 'race', label: 'Race', icon: 'keyboard' },
          { id: 'ranks', label: 'Ranks', icon: 'leaderboard' },
          { id: 'history', label: 'History', icon: 'history' },
          { id: 'settings', label: 'Settings', icon: 'settings' }
        ].map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                if (tab.id === 'race') setGameRoute('home');
              }}
              className={`flex flex-col items-center justify-center py-2 px-1 flex-1 border border-transparent rounded-xl transition-all cursor-pointer ${
                isSelected 
                  ? "bg-[#2563eb] text-white font-mono text-[10px] shadow-md shadow-blue-500/25 border border-white/20" 
                  : "text-white/60 hover:text-white"
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
              <span className="font-mono text-[8px] mt-0.5 tracking-tighter uppercase font-medium">{tab.label}</span>
            </button>
          );
        })}
      </nav>

    </div>
  );
}
