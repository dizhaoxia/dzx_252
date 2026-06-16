import React from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

const ModeToggle: React.FC = () => {
  const { inputMode, setInputMode } = useGameStore();

  const handleModeChange = (mode: 'pinyin' | 'zhuyin') => {
    soundManager.playClick();
    setInputMode(mode);
  };

  return (
    <div className="flex justify-center items-center gap-2 md:gap-4 mb-2">
      <motion.button
        whileHover={inputMode !== 'pinyin' ? { scale: 1.05 } : {}}
        whileTap={inputMode !== 'pinyin' ? { scale: 0.95 } : {}}
        onClick={() => handleModeChange('pinyin')}
        className={`px-6 py-3 md:px-8 md:py-4 rounded-2xl md:rounded-3xl text-lg md:text-xl font-bold shadow-xl transition-all border-4 ${
          inputMode === 'pinyin'
            ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white border-yellow-300 shadow-2xl scale-105'
            : 'bg-white/80 text-purple-600 border-purple-200 hover:bg-white'
        }`}
      >
        🔤 拼音
      </motion.button>
      <motion.button
        whileHover={inputMode !== 'zhuyin' ? { scale: 1.05 } : {}}
        whileTap={inputMode !== 'zhuyin' ? { scale: 0.95 } : {}}
        onClick={() => handleModeChange('zhuyin')}
        className={`px-6 py-3 md:px-8 md:py-4 rounded-2xl md:rounded-3xl text-lg md:text-xl font-bold shadow-xl transition-all border-4 ${
          inputMode === 'zhuyin'
            ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-yellow-300 shadow-2xl scale-105'
            : 'bg-white/80 text-purple-600 border-purple-200 hover:bg-white'
        }`}
      >
        🔡 注音
      </motion.button>
    </div>
  );
};

export default ModeToggle;
