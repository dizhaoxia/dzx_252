export interface Word {
  id: number;
  name: string;
  imageUrl: string;
  pinyin: string[];
  zhuyin: string[];
  pinyinDisplay: string;
  isHidden: boolean;
}

export type Difficulty = 'easy' | 'hard';
export type GameView = 'game' | 'gallery' | 'certificate' | 'island';

export interface GameStats {
  totalAttempts: number;
  correctAttempts: number;
  wordStats: Record<number, { attempts: number; correct: number }>;
}

export interface GameState {
  currentChestIndex: number;
  stars: number;
  currentSpelling: string[];
  chestWords: Word[];
  isChestOpen: boolean;
  showError: boolean;
  correctAnswer: string | null;
  soundEnabled: boolean;
  musicEnabled: boolean;
  voiceEnabled: boolean;
  inputMode: 'pinyin' | 'zhuyin';
  showVictory: boolean;
  showHiddenIsland: boolean;
  unlockedWords: number[];
  difficulty: Difficulty;
  currentView: GameView;
  stats: GameStats;
  allChestsCompleted: boolean;
}

export interface GameActions {
  addLetter: (letter: string) => void;
  removeLetter: (index: number) => void;
  clearSpelling: () => void;
  submitAnswer: () => void;
  nextChest: () => void;
  resetGame: () => void;
  resetAllProgress: () => void;
  toggleSound: () => void;
  toggleMusic: () => void;
  toggleVoice: () => void;
  setInputMode: (mode: 'pinyin' | 'zhuyin') => void;
  setDifficulty: (difficulty: Difficulty) => void;
  setCurrentView: (view: GameView) => void;
  hideError: () => void;
  setChestOpen: (open: boolean) => void;
  setShowVictory: (show: boolean) => void;
  setShowHiddenIsland: (show: boolean) => void;
  startHiddenIsland: () => void;
  speakLetter: (letter: string, mode: 'pinyin' | 'zhuyin') => void;
  speakWord: (word: Word) => void;
}
