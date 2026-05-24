export interface ResultRecord {
  id: string;
  username: string;
  wpm: number;
  accuracy: number;
  time: number; // in seconds
  streak: number;
  peakWpm: number;
  sessionFlow: number[]; // speed sequence array
  date: string;
  mode: 'race' | 'practice';
}

export interface StatsSummary {
  globalRank: number;
  peakWpm: number;
  avgAccuracy: number;
  dayStreak: number;
  totalSessions: number;
}

export type WordBankTheme = 'names' | 'tech' | 'quotes' | 'standard';
export type TypingLevel = 'easy' | 'medium' | 'hard';

export interface SettingsState {
  username: string;
  duration: number; // e.g. 15, 30, 60
  wordBankTheme: WordBankTheme;
  soundEnabled: boolean;
  keyboardVisualEnabled: boolean;
  level: TypingLevel;
}
