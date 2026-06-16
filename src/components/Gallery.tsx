import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import wordsData from '../data/words.json';
import { soundManager } from '../utils/soundManager';

const Gallery: React.FC = () => {
  const { currentView, setCurrentView, unlockedWords, inputMode, speakWord } = useGameStore();
  const isOpen = currentView === 'gallery';

  const handleClose = () => {
    soundManager.playClick();
    setCurrentView('game');
  };

  const handleWordClick = (word: typeof wordsData[0]) => {
    soundManager.playClick();
    speakWord(word);
  };

  const normalWords = wordsData.filter(w => !w.isHidden);
  const hiddenWords = wordsData.filter(w => w.isHidden);
  const allWords = [...normalWords, ...hiddenWords];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-x-4 top-4 bottom-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[90%] md:max-w-4xl bg-gradient-to-b from-sky-100 to-green-100 rounded-3xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 md:p-6 bg-gradient-to-r from-purple-500 to-pink-500">
              <h2 className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
                📖 宝箱图鉴
              </h2>
              <button
                onClick={handleClose}
                className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center text-xl text-white hover:bg-white/50 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-4 md:p-6 overflow-y-auto h-[calc(100%-80px)]">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-purple-700 mb-4">
                  🏝️ 主冒险岛 ({unlockedWords.filter(id => !wordsData.find(w => w.id === id)?.isHidden).length}/{normalWords.length})
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 md:gap-4">
                  {normalWords.map((word) => {
                    const isUnlocked = unlockedWords.includes(word.id);
                    return (
                      <motion.div
                        key={word.id}
                        whileHover={isUnlocked ? { scale: 1.05, y: -4 } : {}}
                        whileTap={isUnlocked ? { scale: 0.95 } : {}}
                        onClick={() => isUnlocked && handleWordClick(word)}
                        className={`relative rounded-2xl p-2 md:p-3 transition-all ${
                          isUnlocked
                            ? 'bg-white shadow-lg cursor-pointer border-4 border-yellow-300'
                            : 'bg-gray-200 opacity-70 cursor-not-allowed'
                        }`}
                      >
                        {isUnlocked ? (
                          <>
                            <div className="w-full aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
                              <img
                                src={word.imageUrl}
                                alt={word.name}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            </div>
                            <p className="text-center text-base md:text-lg font-bold mt-2 text-gray-700">
                              {word.name}
                            </p>
                            <p className="text-center text-xs md:text-sm text-purple-500 font-semibold">
                              {inputMode === 'pinyin' ? word.pinyinDisplay : word.zhuyin.join(' ')}
                            </p>
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center py-4">
                            <span className="text-4xl md:text-5xl mb-2">🔒</span>
                            <p className="text-center text-sm text-gray-500 font-bold">未解锁</p>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {unlockedWords.some(id => wordsData.find(w => w.id === id)?.isHidden) || hiddenWords.some(w => unlockedWords.includes(w.id)) ? (
                <div>
                  <h3 className="text-xl font-bold text-purple-700 mb-4">
                    🏴‍☠️ 隐藏冒险岛 ({unlockedWords.filter(id => wordsData.find(w => w.id === id)?.isHidden).length}/{hiddenWords.length})
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 md:gap-4">
                    {hiddenWords.map((word) => {
                      const isUnlocked = unlockedWords.includes(word.id);
                      return (
                        <motion.div
                          key={word.id}
                          whileHover={isUnlocked ? { scale: 1.05, y: -4 } : {}}
                          whileTap={isUnlocked ? { scale: 0.95 } : {}}
                          onClick={() => isUnlocked && handleWordClick(word)}
                          className={`relative rounded-2xl p-2 md:p-3 transition-all ${
                            isUnlocked
                              ? 'bg-gradient-to-br from-purple-100 to-pink-100 shadow-lg cursor-pointer border-4 border-purple-400'
                              : 'bg-gray-300 opacity-50 cursor-not-allowed'
                          }`}
                        >
                          {isUnlocked ? (
                            <>
                              <div className="w-full aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-purple-200 to-pink-200">
                                <img
                                  src={word.imageUrl}
                                  alt={word.name}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                />
                              </div>
                              <p className="text-center text-base md:text-lg font-bold mt-2 text-gray-700">
                                {word.name}
                              </p>
                              <p className="text-center text-xs md:text-sm text-purple-500 font-semibold">
                                {inputMode === 'pinyin' ? word.pinyinDisplay : word.zhuyin.join(' ')}
                              </p>
                            </>
                          ) : (
                            <div className="flex flex-col items-center justify-center py-4">
                              <span className="text-4xl md:text-5xl mb-2">🔒</span>
                              <p className="text-center text-sm text-gray-500 font-bold">未解锁</p>
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 bg-white/50 rounded-2xl">
                  <p className="text-4xl mb-3">🗝️</p>
                  <p className="text-gray-600 font-semibold">完成所有主岛宝箱后解锁隐藏冒险岛！</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Gallery;
