import React from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';

const ProgressBar: React.FC = () => {
  const { stars, currentChestIndex, chestWords, showHiddenIsland } = useGameStore();
  const totalChests = chestWords.length;

  return (
    <div className="w-full max-w-md mx-auto mb-2 md:mb-4">
      <div className="text-center mb-1">
        <span className={`text-xs md:text-sm font-bold px-3 py-1 rounded-full ${showHiddenIsland ? 'bg-purple-500 text-white' : 'bg-yellow-400 text-yellow-900'}`}>
          {showHiddenIsland ? '🏴‍☠️ 隐藏冒险岛' : '🏝️ 主冒险岛'}
        </span>
      </div>
      
      <div className="flex items-center justify-center gap-1 md:gap-2 mb-1 md:mb-2">
        {[...Array(totalChests)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 1 }}
            animate={{
              scale: i < stars ? [1, 1.2, 1] : 1,
            }}
            transition={{
              duration: 0.3,
              delay: i < stars ? i * 0.1 : 0,
            }}
            className="text-2xl md:text-4xl"
          >
            {i < stars ? '⭐' : '☆'}
          </motion.div>
        ))}
      </div>
      
      <div className="flex items-center justify-center gap-1">
        {[...Array(totalChests)].map((_, i) => (
          <div
            key={i}
            className={`w-6 md:w-8 h-2 md:h-3 rounded-full transition-all duration-300 ${
              i <= currentChestIndex
                ? showHiddenIsland
                  ? 'bg-gradient-to-r from-purple-400 to-pink-500'
                  : 'bg-gradient-to-r from-yellow-400 to-yellow-500'
                : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
      
      <p className="text-center text-white font-bold text-sm md:text-base mt-1 md:mt-2 drop-shadow-lg">
        第 {currentChestIndex + 1} / {totalChests} 个宝箱
      </p>
    </div>
  );
};

export default ProgressBar;
