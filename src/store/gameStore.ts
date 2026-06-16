import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GameState, GameActions, Word } from '../types';
import wordsData from '../data/words.json';

const getRandomChestWords = (): Word[] => {
  const shuffled = [...wordsData].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 5);
};

const initialState: Omit<GameState, 'chestWords'> = {
  currentChestIndex: 0,
  stars: 0,
  currentSpelling: [],
  isChestOpen: false,
  showError: false,
  correctAnswer: null,
  soundEnabled: true,
  musicEnabled: true,
  inputMode: 'pinyin',
  showVictory: false,
};

const isValidChestWords = (words: Word[] | undefined): words is Word[] => {
  return Array.isArray(words) && words.length === 5 && words.every(w => w && w.id && w.name && w.pinyin && w.zhuyin);
};

export const useGameStore = create<GameState & GameActions>()(
  persist(
    (set, get) => ({
      ...initialState,
      chestWords: getRandomChestWords(),

      addLetter: (letter: string) => {
        const { currentSpelling, isChestOpen, chestWords, currentChestIndex, inputMode } = get();
        if (isChestOpen) return;
        const currentWord = chestWords[currentChestIndex];
        if (!currentWord) return;
        const targetLength = inputMode === 'pinyin' ? currentWord.pinyin.length : currentWord.zhuyin.length;
        if (currentSpelling.length < targetLength) {
          set({ currentSpelling: [...currentSpelling, letter] });
        }
      },

      removeLetter: (index: number) => {
        const { currentSpelling, isChestOpen } = get();
        if (isChestOpen) return;
        const newSpelling = currentSpelling.filter((_, i) => i !== index);
        set({ currentSpelling: newSpelling });
      },

      clearSpelling: () => {
        set({ currentSpelling: [] });
      },

      submitAnswer: () => {
        const { currentSpelling, chestWords, currentChestIndex, inputMode, stars } = get();
        const currentWord = chestWords[currentChestIndex];
        if (!currentWord) return;

        const correctLetters = inputMode === 'pinyin' ? currentWord.pinyin : currentWord.zhuyin;
        const isCorrect = currentSpelling.join('') === correctLetters.join('');

        if (isCorrect) {
          const newStars = stars + 1;
          set({
            isChestOpen: true,
            stars: newStars,
            showError: false,
            correctAnswer: null,
            showVictory: newStars >= 5,
          });
        } else {
          set({
            showError: true,
            correctAnswer: correctLetters.join(''),
          });
        }
      },

      nextChest: () => {
        const { currentChestIndex, chestWords } = get();
        if (currentChestIndex < chestWords.length - 1) {
          set({
            currentChestIndex: currentChestIndex + 1,
            currentSpelling: [],
            isChestOpen: false,
            showError: false,
            correctAnswer: null,
          });
        }
      },

      resetGame: () => {
        set({
          ...initialState,
          chestWords: getRandomChestWords(),
        });
      },

      toggleSound: () => {
        set((state) => ({ soundEnabled: !state.soundEnabled }));
      },

      toggleMusic: () => {
        set((state) => ({ musicEnabled: !state.musicEnabled }));
      },

      setInputMode: (mode: 'pinyin' | 'zhuyin') => {
        set({ inputMode: mode, currentSpelling: [] });
      },

      hideError: () => {
        set({ showError: false, correctAnswer: null });
      },

      setChestOpen: (open: boolean) => {
        set({ isChestOpen: open });
      },

      setShowVictory: (show: boolean) => {
        set({ showVictory: show });
      },
    }),
    {
      name: 'pinyin-adventure-storage',
      partialize: (state) => ({
        currentChestIndex: state.currentChestIndex,
        stars: state.stars,
        soundEnabled: state.soundEnabled,
        musicEnabled: state.musicEnabled,
        inputMode: state.inputMode,
        chestWords: state.chestWords,
      }),
      onRehydrateStorage: () => (state) => {
        if (state && !isValidChestWords(state.chestWords)) {
          state.chestWords = getRandomChestWords();
        }
        if (state && state.currentChestIndex >= 5) {
          state.currentChestIndex = 0;
        }
      },
    }
  )
);
