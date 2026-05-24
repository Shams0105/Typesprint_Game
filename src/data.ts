import { WordBankTheme, TypingLevel } from "./types";

export const WORD_BANKS: Record<WordBankTheme, string[]> = {
  names: [
    "AHETESHAM",
    "TypeSprint",
    "Vite",
    "TypeScript",
    "React",
    "Express",
    "Tailwind",
    "Google",
    "DeepMind",
    "Binary",
    "Database",
    "Active",
    "Streak",
    "Speedometer",
    "Keyboard",
    "Spacebar",
    "Cursor",
    "WPM",
    "Leaderboard"
  ],
  tech: [
    "interface",
    "async",
    "await",
    "promise",
    "const",
    "export",
    "function",
    "return",
    "default",
    "import",
    "express",
    "document",
    "addEventListener",
    "querySelector",
    "tailwind",
    "flex",
    "grid",
    "rounded",
    "transition",
    "duration",
    "animate",
    "motion",
    "canvas",
    "server",
    "client",
    "bundle"
  ],
  quotes: [
    "Swiftly typing across the digital landscape, accuracy becomes the true rhythm of efficiency.",
    "Master the speed of thought and achieve the ultimate flow state in high-octane practice sessions.",
    "Precision beats speed, and speed beats everything else. Keep your eyes on the target.",
    "Excellent interfaces emerge from meticulous typography, clean alignment, and cohesive negative space."
  ],
  standard: [
    "The quick brown fox jumps over the lazy dog in high spirits.",
    "Typing is a critical superpower for engineers and designers navigating the cyber world.",
    "Developing deep concentration allows minds to unlock full creative problem solving speeds.",
    "Consistency creates momentum and transforms minor actions into monumental achievements."
  ]
};

// Generates an array of words based on selected theme and difficulty level
export function generateWords(theme: WordBankTheme, count = 50, level: TypingLevel = "medium"): string[] {
  const bank = WORD_BANKS[theme];
  if (theme === "quotes") {
    // For quotes, we split a random quote into words
    const randomQuote = bank[Math.floor(Math.random() * bank.length)];
    const words = randomQuote.split(/\s+/);
    
    if (level === "easy") {
      return words
        .map(w => w.replace(/[^a-zA-Z]/g, "").toLowerCase())
        .filter(w => w.length > 0 && w.length <= 5)
        .slice(0, count);
    } else if (level === "hard") {
      return words
        .map((w, idx) => {
          if (idx % 2 === 0) return w.toUpperCase();
          if (idx % 3 === 0) return w + ";";
          return w;
        })
        .slice(0, count);
    }
    return words.slice(0, count);
  }
  
  let processedBank = [...bank];
  if (level === "easy") {
    // Easy: shorter words, all lowercase
    processedBank = bank
      .map(w => w.toLowerCase())
      .filter(w => w.length <= 6);
    if (processedBank.length === 0) processedBank = bank.map(w => w.toLowerCase());
  } else if (level === "hard") {
    // Hard: uppercase injections, coding suffixes
    processedBank = bank.map((w, idx) => {
      if (idx % 2 === 0) return w.toUpperCase() + (theme === "tech" ? "()" : "!");
      return w;
    });
  }

  // Standard list shuffle and return
  const result: string[] = [];
  for (let i = 0; i < count; i++) {
    const word = processedBank[Math.floor(Math.random() * processedBank.length)];
    result.push(word);
  }
  return result;
}
