export interface Word {
  id: number;
  name: string;
  imageUrl: string;
  pinyin: string[];
  zhuyin: string[];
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
  inputMode: 'pinyin' | 'zhuyin';
  showVictory: boolean;
}

export interface GameActions {
  addLetter: (letter: string) => void;
  removeLetter: (index: number) => void;
  clearSpelling: () => void;
  submitAnswer: () => void;
  nextChest: () => void;
  resetGame: () => void;
  toggleSound: () => void;
  toggleMusic: () => void;
  setInputMode: (mode: 'pinyin' | 'zhuyin') => void;
  hideError: () => void;
  setChestOpen: (open: boolean) => void;
  setShowVictory: (show: boolean) => void;
}
