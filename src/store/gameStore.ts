import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GameState, GameActions, Word, Difficulty } from '../types';
import wordsData from '../data/words.json';
import { voiceManager } from '../utils/voiceManager';

const NORMAL_CHEST_COUNT = 5;
const HIDDEN_CHEST_COUNT = 5;

const getRandomChestWords = (includeHidden: boolean = false): Word[] => {
  const normalWords = wordsData.filter(w => !w.isHidden);
  const hiddenWords = wordsData.filter(w => w.isHidden);
  
  const shuffledNormal = [...normalWords].sort(() => Math.random() - 0.5);
  let result = shuffledNormal.slice(0, NORMAL_CHEST_COUNT);
  
  if (includeHidden) {
    const shuffledHidden = [...hiddenWords].sort(() => Math.random() - 0.5);
    result = [...result, ...shuffledHidden.slice(0, HIDDEN_CHEST_COUNT)];
  }
  
  return result;
};

const initialStats = {
  totalAttempts: 0,
  correctAttempts: 0,
  wordStats: {},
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
  voiceEnabled: true,
  inputMode: 'pinyin',
  showVictory: false,
  showHiddenIsland: false,
  unlockedWords: [],
  difficulty: 'easy',
  currentView: 'game',
  stats: initialStats,
  allChestsCompleted: false,
};

const isValidChestWords = (words: Word[] | undefined): words is Word[] => {
  return Array.isArray(words) && words.length >= 5 && words.every(w => w && w.id && w.name && w.pinyin && w.zhuyin);
};

export const useGameStore = create<GameState & GameActions>()(
  persist(
    (set, get) => ({
      ...initialState,
      chestWords: getRandomChestWords(),

      addLetter: (letter: string) => {
        const { currentSpelling, isChestOpen, chestWords, currentChestIndex, inputMode, voiceEnabled } = get();
        if (isChestOpen) return;
        const currentWord = chestWords[currentChestIndex];
        if (!currentWord) return;
        const targetLength = inputMode === 'pinyin' ? currentWord.pinyin.length : currentWord.zhuyin.length;
        if (currentSpelling.length < targetLength) {
          if (voiceEnabled) {
            voiceManager.speakLetter(letter, inputMode);
          }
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
        const { currentSpelling, chestWords, currentChestIndex, inputMode, stars, unlockedWords, stats, voiceEnabled } = get();
        const currentWord = chestWords[currentChestIndex];
        if (!currentWord) return;

        const correctLetters = inputMode === 'pinyin' ? currentWord.pinyin : currentWord.zhuyin;
        const isCorrect = currentSpelling.join('') === correctLetters.join('');

        const newWordStats = { ...stats.wordStats };
        const currentWordStat = newWordStats[currentWord.id] || { attempts: 0, correct: 0 };
        currentWordStat.attempts += 1;

        if (isCorrect) {
          currentWordStat.correct += 1;
          newWordStats[currentWord.id] = currentWordStat;

          const newStars = stars + 1;
          const newUnlocked = unlockedWords.includes(currentWord.id) ? unlockedWords : [...unlockedWords, currentWord.id];
          const totalChests = chestWords.length;
          const isAllCompleted = newStars >= totalChests;

          if (voiceEnabled) {
            voiceManager.speakWord(currentWord);
          }

          set({
            isChestOpen: true,
            stars: newStars,
            showError: false,
            correctAnswer: null,
            showVictory: isAllCompleted,
            unlockedWords: newUnlocked,
            allChestsCompleted: isAllCompleted,
            stats: {
              totalAttempts: stats.totalAttempts + 1,
              correctAttempts: stats.correctAttempts + 1,
              wordStats: newWordStats,
            },
          });
        } else {
          newWordStats[currentWord.id] = currentWordStat;
          set({
            showError: true,
            correctAnswer: correctLetters.join(''),
            stats: {
              ...stats,
              totalAttempts: stats.totalAttempts + 1,
              wordStats: newWordStats,
            },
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
        const { showHiddenIsland } = get();
        set({
          currentChestIndex: 0,
          stars: 0,
          currentSpelling: [],
          isChestOpen: false,
          showError: false,
          correctAnswer: null,
          showVictory: false,
          chestWords: getRandomChestWords(showHiddenIsland),
        });
      },

      resetAllProgress: () => {
        set({
          ...initialState,
          chestWords: getRandomChestWords(),
          stats: initialStats,
          unlockedWords: [],
        });
      },

      toggleSound: () => {
        set((state) => ({ soundEnabled: !state.soundEnabled }));
      },

      toggleMusic: () => {
        set((state) => ({ musicEnabled: !state.musicEnabled }));
      },

      toggleVoice: () => {
        const newEnabled = !get().voiceEnabled;
        voiceManager.setEnabled(newEnabled);
        set({ voiceEnabled: newEnabled });
      },

      setInputMode: (mode: 'pinyin' | 'zhuyin') => {
        set({ inputMode: mode, currentSpelling: [] });
      },

      setDifficulty: (difficulty: Difficulty) => {
        set({ difficulty, currentSpelling: [] });
      },

      setCurrentView: (view) => {
        set({ currentView: view });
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

      setShowHiddenIsland: (show: boolean) => {
        set({ showHiddenIsland: show });
      },

      startHiddenIsland: () => {
        set({
          currentChestIndex: 0,
          stars: 0,
          currentSpelling: [],
          isChestOpen: false,
          showError: false,
          correctAnswer: null,
          showVictory: false,
          showHiddenIsland: true,
          chestWords: getRandomChestWords(true),
        });
      },

      speakLetter: (letter: string, mode: 'pinyin' | 'zhuyin') => {
        if (get().voiceEnabled) {
          voiceManager.speakLetter(letter, mode);
        }
      },

      speakWord: (word: Word) => {
        if (get().voiceEnabled) {
          voiceManager.speakWord(word);
        }
      },
    }),
    {
      name: 'pinyin-adventure-storage',
      partialize: (state) => ({
        currentChestIndex: state.currentChestIndex,
        stars: state.stars,
        soundEnabled: state.soundEnabled,
        musicEnabled: state.musicEnabled,
        voiceEnabled: state.voiceEnabled,
        inputMode: state.inputMode,
        chestWords: state.chestWords,
        unlockedWords: state.unlockedWords,
        difficulty: state.difficulty,
        stats: state.stats,
        allChestsCompleted: state.allChestsCompleted,
        showHiddenIsland: state.showHiddenIsland,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          voiceManager.setEnabled(state.voiceEnabled);
          if (!isValidChestWords(state.chestWords)) {
            state.chestWords = getRandomChestWords(state.showHiddenIsland);
          }
          if (state.currentChestIndex >= state.chestWords.length) {
            state.currentChestIndex = 0;
          }
        }
      },
    }
  )
);
