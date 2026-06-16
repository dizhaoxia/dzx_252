import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

const NextChestButton: React.FC = () => {
  const { isChestOpen, currentChestIndex, chestWords, nextChest } = useGameStore();
  const hasNext = currentChestIndex < chestWords.length - 1;

  const handleNext = () => {
    soundManager.playClick();
    nextChest();
  };

  return (
    <AnimatePresence>
      {isChestOpen && hasNext && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ delay: 1 }}
          className="flex justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            className="px-8 py-3 md:px-10 md:py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xl md:text-2xl font-bold rounded-full shadow-2xl hover:from-orange-600 hover:to-amber-600 transition-all min-w-[180px]"
          >
            ➡️ 下一个宝箱
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NextChestButton;
