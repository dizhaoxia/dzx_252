import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

const pinyinAlphabet = [
  'b', 'p', 'm', 'f', 'd', 't', 'n', 'l',
  'g', 'k', 'h', 'j', 'q', 'x', 'zh', 'ch', 'sh', 'r',
  'z', 'c', 's', 'y', 'w',
  'a', 'o', 'e', 'i', 'u', 'ü',
  'ā', 'á', 'ǎ', 'à',
  'ō', 'ó', 'ǒ', 'ò',
  'ē', 'é', 'ě', 'è',
  'ī', 'í', 'ǐ', 'ì',
  'ū', 'ú', 'ǔ', 'ù',
  'ǖ', 'ǘ', 'ǚ', 'ǜ',
];

const zhuyinSymbols = [
  'ㄅ', 'ㄆ', 'ㄇ', 'ㄈ', 'ㄉ', 'ㄊ', 'ㄋ', 'ㄌ',
  'ㄍ', 'ㄎ', 'ㄏ', 'ㄐ', 'ㄑ', 'ㄒ',
  'ㄓ', 'ㄔ', 'ㄕ', 'ㄖ',
  'ㄗ', 'ㄘ', 'ㄙ',
  'ㄧ', 'ㄨ', 'ㄩ',
  'ㄚ', 'ㄛ', 'ㄜ', 'ㄝ',
  'ㄞ', 'ㄟ', 'ㄠ', 'ㄡ',
  'ㄢ', 'ㄣ', 'ㄤ', 'ㄥ', 'ㄦ',
];

const pinyinSimilarGroups = [
  ['b', 'd', 'p', 'q'],
  ['m', 'n'],
  ['f', 't'],
  ['g', 'k', 'h'],
  ['j', 'q', 'x'],
  ['zh', 'ch', 'sh', 'r'],
  ['z', 'c', 's'],
  ['a', 'o', 'e'],
  ['i', 'u', 'ü'],
];

const zhuyinSimilarGroups = [
  ['ㄅ', 'ㄉ', 'ㄆ', 'ㄊ'],
  ['ㄇ', 'ㄋ'],
  ['ㄈ', 'ㄊ'],
  ['ㄍ', 'ㄎ', 'ㄏ'],
  ['ㄐ', 'ㄑ', 'ㄒ'],
  ['ㄓ', 'ㄔ', 'ㄕ', 'ㄖ'],
  ['ㄗ', 'ㄘ', 'ㄙ'],
  ['ㄧ', 'ㄨ', 'ㄩ'],
  ['ㄚ', 'ㄛ', 'ㄜ', 'ㄝ'],
];

const LetterButtons: React.FC = () => {
  const { addLetter, currentSpelling, isChestOpen, chestWords, currentChestIndex, inputMode, showError, difficulty } = useGameStore();
  const currentWord = chestWords[currentChestIndex];

  const candidateLetters = useMemo(() => {
    if (!currentWord) return [];

    const correctLetters = inputMode === 'pinyin' ? currentWord.pinyin : currentWord.zhuyin;
    const allLetters = inputMode === 'pinyin' ? pinyinAlphabet : zhuyinSymbols;
    const similarGroups = inputMode === 'pinyin' ? pinyinSimilarGroups : zhuyinSimilarGroups;
    
    const nextCorrectIndex = currentSpelling.length;
    const nextCorrectLetter = correctLetters[nextCorrectIndex];

    const usedLetters = new Set(correctLetters);
    const availableDistractors = allLetters.filter(l => !usedLetters.has(l));
    
    const distractors: string[] = [];
    const distractorCount = difficulty === 'easy' ? 2 : 5;

    if (difficulty === 'hard' && nextCorrectLetter) {
      for (const group of similarGroups) {
        if (group.includes(nextCorrectLetter)) {
          const similarLetters = group.filter(l => l !== nextCorrectLetter && !usedLetters.has(l));
          while (distractors.length < Math.min(3, similarLetters.length) && distractors.length < distractorCount) {
            const randomIndex = Math.floor(Math.random() * similarLetters.length);
            const letter = similarLetters[randomIndex];
            if (!distractors.includes(letter)) {
              distractors.push(letter);
            }
          }
          break;
        }
      }
    }

    const remainingDistractors = availableDistractors.filter(l => !distractors.includes(l));
    while (distractors.length < distractorCount && remainingDistractors.length > 0) {
      const randomIndex = Math.floor(Math.random() * remainingDistractors.length);
      distractors.push(remainingDistractors.splice(randomIndex, 1)[0]);
    }

    const candidates = [...correctLetters, ...distractors];
    return candidates.sort(() => Math.random() - 0.5);
  }, [currentWord, currentSpelling.length, inputMode, difficulty]);

  const handleLetterClick = (letter: string) => {
    if (!isChestOpen) {
      soundManager.playClick();
      addLetter(letter);
    }
  };

  const nextCorrectIndex = currentWord
    ? inputMode === 'pinyin'
      ? currentWord.pinyin
      : currentWord.zhuyin
    : [];
  const nextCorrectLetter = nextCorrectIndex[currentSpelling.length];

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="bg-white/90 backdrop-blur rounded-2xl md:rounded-3xl p-3 md:p-4 shadow-xl border-4 border-blue-300">
        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
          {candidateLetters.map((letter, index) => {
            const isNextCorrect = letter === nextCorrectLetter && !isChestOpen;
            
            return (
              <motion.button
                key={letter + index}
                whileHover={!isChestOpen ? { scale: 1.1 } : {}}
                whileTap={!isChestOpen ? { scale: 0.9 } : {}}
                onClick={() => handleLetterClick(letter)}
                disabled={isChestOpen}
                className={`w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl text-2xl md:text-3xl font-bold flex items-center justify-center shadow-lg transition-all duration-200 min-w-[56px] min-h-[56px] ${
                  isNextCorrect
                    ? 'bg-gradient-to-br from-yellow-400 to-yellow-500 text-yellow-900 animate-breathe'
                    : 'bg-gradient-to-br from-blue-400 to-blue-500 text-white'
                } ${isChestOpen ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-xl'} ${
                  showError ? 'animate-shake' : ''
                }`}
              >
                {letter}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LetterButtons;
