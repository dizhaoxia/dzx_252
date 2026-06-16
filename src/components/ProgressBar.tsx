import React from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';

const ProgressBar: React.FC = () => {
  const { stars, currentChestIndex } = useGameStore();

  return (
    <div className="w-full max-w-md mx-auto mb-2 md:mb-4">
      <div className="flex items-center justify-center gap-1 md:gap-2 mb-1 md:mb-2">
        {[...Array(5)].map((_, i) => (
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
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`w-8 md:w-10 h-2 md:h-3 rounded-full transition-all duration-300 ${
              i <= currentChestIndex
                ? 'bg-gradient-to-r from-yellow-400 to-yellow-500'
                : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
      
      <p className="text-center text-white font-bold text-sm md:text-base mt-1 md:mt-2 drop-shadow-lg">
        第 {currentChestIndex + 1} / 5 个宝箱
      </p>
    </div>
  );
};

export default ProgressBar;
