import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

const SettingsPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { soundEnabled, musicEnabled, inputMode, toggleSound, toggleMusic, setInputMode } = useGameStore();

  const handleToggleSound = () => {
    soundManager.playClick();
    soundManager.setSoundEnabled(!soundEnabled);
    toggleSound();
  };

  const handleToggleMusic = () => {
    soundManager.playClick();
    soundManager.setMusicEnabled(!musicEnabled);
    toggleMusic();
  };

  const handleModeChange = (mode: 'pinyin' | 'zhuyin') => {
    soundManager.playClick();
    setInputMode(mode);
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-30 w-14 h-14 bg-white/90 backdrop-blur rounded-full shadow-xl flex items-center justify-center text-2xl border-2 border-purple-300"
      >
        ⚙️
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/30 z-40"
            />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-80 bg-white/95 backdrop-blur-lg shadow-2xl z-50 p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-700">⚙️ 设置</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xl hover:bg-gray-300 transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                <div className="bg-purple-50 rounded-2xl p-4">
                  <h3 className="text-lg font-bold text-purple-700 mb-4">🔤 输入模式</h3>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleModeChange('pinyin')}
                      className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all ${
                        inputMode === 'pinyin'
                          ? 'bg-purple-500 text-white shadow-lg'
                          : 'bg-white text-purple-500 border-2 border-purple-300'
                      }`}
                    >
                      拼音
                    </button>
                    <button
                      onClick={() => handleModeChange('zhuyin')}
                      className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all ${
                        inputMode === 'zhuyin'
                          ? 'bg-purple-500 text-white shadow-lg'
                          : 'bg-white text-purple-500 border-2 border-purple-300'
                      }`}
                    >
                      注音
                    </button>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-2xl p-4">
                  <h3 className="text-lg font-bold text-blue-700 mb-4">🎵 音乐</h3>
                  <button
                    onClick={handleToggleMusic}
                    className={`w-full py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                      musicEnabled
                        ? 'bg-blue-500 text-white shadow-lg'
                        : 'bg-white text-blue-500 border-2 border-blue-300'
                    }`}
                  >
                    {musicEnabled ? '🔊 已开启' : '🔇 已关闭'}
                  </button>
                </div>

                <div className="bg-green-50 rounded-2xl p-4">
                  <h3 className="text-lg font-bold text-green-700 mb-4">🔔 音效</h3>
                  <button
                    onClick={handleToggleSound}
                    className={`w-full py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                      soundEnabled
                        ? 'bg-green-500 text-white shadow-lg'
                        : 'bg-white text-green-500 border-2 border-green-300'
                    }`}
                  >
                    {soundEnabled ? '🔊 已开启' : '🔇 已关闭'}
                  </button>
                </div>

                <div className="bg-gray-50 rounded-2xl p-4 mt-8">
                  <p className="text-sm text-gray-500 text-center">
                    💡 小提示：点击黄色发光的按钮可以按顺序拼写哦！
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default SettingsPanel;
