import React from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

const SubmitButton: React.FC = () => {
  const { submitAnswer, currentSpelling, isChestOpen, chestWords, currentChestIndex, inputMode } = useGameStore();
  const currentWord = chestWords[currentChestIndex];
  const targetLength = currentWord
    ? inputMode === 'pinyin'
      ? currentWord.pinyin.length
      : currentWord.zhuyin.length
    : 0;

  const isComplete = currentSpelling.length === targetLength;

  const handleSubmit = () => {
    if (isComplete && !isChestOpen) {
      soundManager.playClick();
      submitAnswer();
    }
  };

  return (
    <div className="flex justify-center">
      <motion.button
        whileHover={isComplete && !isChestOpen ? { scale: 1.05 } : {}}
        whileTap={isComplete && !isChestOpen ? { scale: 0.95 } : {}}
        onClick={handleSubmit}
        disabled={!isComplete || isChestOpen}
        className={`px-8 py-3 md:px-10 md:py-4 rounded-full text-xl md:text-2xl font-bold shadow-2xl transition-all min-w-[160px] ${
          isComplete && !isChestOpen
            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 cursor-pointer'
            : 'bg-gray-400 text-gray-200 cursor-not-allowed'
        }`}
      >
        ✅ 提交答案
      </motion.button>
    </div>
  );
};

export default SubmitButton;
