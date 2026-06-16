import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

const SpellingArea: React.FC = () => {
  const { currentSpelling, removeLetter, clearSpelling, isChestOpen, chestWords, currentChestIndex, inputMode } = useGameStore();
  const currentWord = chestWords[currentChestIndex];
  const targetLength = currentWord
    ? inputMode === 'pinyin'
      ? currentWord.pinyin.length
      : currentWord.zhuyin.length
    : 0;

  const handleRemoveLetter = (index: number) => {
    if (!isChestOpen) {
      soundManager.playClick();
      removeLetter(index);
    }
  };

  const handleClear = () => {
    if (!isChestOpen && currentSpelling.length > 0) {
      soundManager.playClick();
      clearSpelling();
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white/90 backdrop-blur rounded-3xl p-4 shadow-xl border-4 border-purple-300">
        <div className="flex items-center justify-center gap-2 min-h-[80px] flex-wrap">
          {[...Array(targetLength)].map((_, i) => (
            <div
              key={i}
              className="w-14 h-14 rounded-xl border-4 border-dashed border-purple-300 flex items-center justify-center"
            >
              <AnimatePresence mode="wait">
                {currentSpelling[i] && (
                  <motion.button
                    key={currentSpelling[i] + i}
                    initial={{ scale: 0, y: -20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0, y: 20 }}
                    whileHover={!isChestOpen ? { scale: 1.1 } : {}}
                    whileTap={!isChestOpen ? { scale: 0.9 } : {}}
                    onClick={() => handleRemoveLetter(i)}
                    className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white text-2xl font-bold flex items-center justify-center shadow-lg cursor-pointer"
                    disabled={isChestOpen}
                  >
                    {currentSpelling[i]}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-center">
          <motion.button
            whileHover={currentSpelling.length > 0 && !isChestOpen ? { scale: 1.05 } : {}}
            whileTap={currentSpelling.length > 0 && !isChestOpen ? { scale: 0.95 } : {}}
            onClick={handleClear}
            disabled={currentSpelling.length === 0 || isChestOpen}
            className={`px-6 py-2 rounded-full font-bold text-lg transition-all ${
              currentSpelling.length > 0 && !isChestOpen
                ? 'bg-red-500 text-white shadow-lg hover:bg-red-600'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            🗑️ 一键清空
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default SpellingArea;
