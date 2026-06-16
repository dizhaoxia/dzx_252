import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

interface TreasureChestProps {
  onChestOpen?: () => void;
}

const TreasureChest: React.FC<TreasureChestProps> = ({ onChestOpen }) => {
  const { isChestOpen, showError, chestWords, currentChestIndex } = useGameStore();
  const currentWord = chestWords[currentChestIndex];

  React.useEffect(() => {
    if (isChestOpen) {
      soundManager.playSuccess();
      onChestOpen?.();
    }
  }, [isChestOpen, onChestOpen]);

  return (
    <div className="flex flex-row items-center justify-center gap-3 md:gap-6">
      <AnimatePresence>
        {currentWord && (
          <motion.div
            key="image-card"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="bg-white rounded-2xl md:rounded-3xl p-3 md:p-4 shadow-2xl border-4 border-yellow-400"
          >
            <div className="w-28 h-28 md:w-40 md:h-40 rounded-xl md:rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
              <img
                src={currentWord.imageUrl}
                alt={currentWord.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="text-center text-2xl md:text-3xl font-bold mt-2 md:mt-3 text-gray-700">
              {currentWord.name}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={showError ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.5 }}
        className="treasure-chest scale-75 md:scale-100"
      >
        <div className={`chest-glow ${isChestOpen ? 'active' : ''}`} />
        <div className={`chest-lid ${isChestOpen ? 'open' : ''}`} />
        <div className="chest-body" />
        {!isChestOpen && <div className="chest-lock" />}
        
        {isChestOpen && (
          <div className="absolute top-8 left-1/2 -translate-x-1/2 text-5xl md:text-6xl">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            >
              💰
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default TreasureChest;
