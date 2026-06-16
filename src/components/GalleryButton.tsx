import React from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

const GalleryButton: React.FC = () => {
  const { setCurrentView, unlockedWords } = useGameStore();

  const handleClick = () => {
    soundManager.playClick();
    setCurrentView('gallery');
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleClick}
      className="fixed top-4 left-4 z-30 w-14 h-14 bg-white/90 backdrop-blur rounded-full shadow-xl flex items-center justify-center text-2xl border-2 border-yellow-300"
    >
      <span className="relative">
        📖
        {unlockedWords.length > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
            {unlockedWords.length}
          </span>
        )}
      </span>
    </motion.button>
  );
};

export default GalleryButton;
