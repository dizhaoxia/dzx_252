import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

const ParentPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPressing, setIsPressing] = useState(false);
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    soundEnabled,
    musicEnabled,
    voiceEnabled,
    difficulty,
    stats,
    toggleSound,
    toggleMusic,
    toggleVoice,
    setDifficulty,
    resetAllProgress,
  } = useGameStore();

  const handlePressStart = () => {
    setIsPressing(true);
    pressTimer.current = setTimeout(() => {
      setIsOpen(true);
      setIsPressing(false);
      soundManager.playClick();
    }, 3000);
  };

  const handlePressEnd = () => {
    setIsPressing(false);
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (pressTimer.current) {
        clearTimeout(pressTimer.current);
      }
    };
  }, []);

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

  const handleToggleVoice = () => {
    soundManager.playClick();
    toggleVoice();
  };

  const handleDifficultyChange = (diff: 'easy' | 'hard') => {
    soundManager.playClick();
    setDifficulty(diff);
  };

  const handleReset = () => {
    setShowConfirm(true);
  };

  const confirmReset = () => {
    soundManager.playClick();
    resetAllProgress();
    setShowConfirm(false);
    setIsOpen(false);
  };

  const accuracyRate = stats.totalAttempts > 0
    ? Math.round((stats.correctAttempts / stats.totalAttempts) * 100)
    : 0;

  return (
    <>
      <div
        className="fixed bottom-4 left-4 z-20 w-12 h-12 flex items-center justify-center"
        onMouseDown={handlePressStart}
        onMouseUp={handlePressEnd}
        onMouseLeave={handlePressEnd}
        onTouchStart={handlePressStart}
        onTouchEnd={handlePressEnd}
      >
        <motion.div
          animate={isPressing ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.5, repeat: isPressing ? Infinity : 0 }}
          className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
        />
        {isPressing && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <svg className="w-12 h-12 -rotate-90">
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="3"
              />
              <motion.circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeDasharray="125.6"
                initial={{ strokeDashoffset: 125.6 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 3, ease: 'linear' }}
              />
            </svg>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white/95 backdrop-blur-lg shadow-2xl z-50 p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-700">👨‍👩‍👧 家长控制</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xl hover:bg-gray-300 transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-5">
                <div className="bg-purple-50 rounded-2xl p-4">
                  <h3 className="text-lg font-bold text-purple-700 mb-4">🎮 难度设置</h3>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleDifficultyChange('easy')}
                      className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all ${
                        difficulty === 'easy'
                          ? 'bg-green-500 text-white shadow-lg'
                          : 'bg-white text-green-500 border-2 border-green-300'
                      }`}
                    >
                      🌟 简单
                    </button>
                    <button
                      onClick={() => handleDifficultyChange('hard')}
                      className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all ${
                        difficulty === 'hard'
                          ? 'bg-red-500 text-white shadow-lg'
                          : 'bg-white text-red-500 border-2 border-red-300'
                      }`}
                    >
                      🔥 困难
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

                <div className="bg-pink-50 rounded-2xl p-4">
                  <h3 className="text-lg font-bold text-pink-700 mb-4">🗣️ 语音提示</h3>
                  <button
                    onClick={handleToggleVoice}
                    className={`w-full py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                      voiceEnabled
                        ? 'bg-pink-500 text-white shadow-lg'
                        : 'bg-white text-pink-500 border-2 border-pink-300'
                    }`}
                  >
                    {voiceEnabled ? '🔊 已开启' : '🔇 已关闭'}
                  </button>
                </div>

                <div className="bg-yellow-50 rounded-2xl p-4">
                  <h3 className="text-lg font-bold text-yellow-700 mb-4">📊 学习统计</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">总尝试次数：</span>
                      <span className="font-bold text-xl text-gray-800">{stats.totalAttempts}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">正确次数：</span>
                      <span className="font-bold text-xl text-green-600">{stats.correctAttempts}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">正确率：</span>
                      <span className={`font-bold text-xl ${accuracyRate >= 80 ? 'text-green-600' : accuracyRate >= 50 ? 'text-yellow-600' : 'text-red-500'}`}>
                        {accuracyRate}%
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-2xl p-4">
                  <h3 className="text-lg font-bold text-red-700 mb-4">⚠️ 危险操作</h3>
                  <AnimatePresence>
                    {!showConfirm ? (
                      <button
                        onClick={handleReset}
                        className="w-full py-3 px-4 rounded-xl font-bold bg-white text-red-500 border-2 border-red-300 hover:bg-red-50 transition-all"
                      >
                        🔄 重置全部游戏进度
                      </button>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="space-y-3"
                      >
                        <p className="text-center text-red-600 font-bold">确认要重置所有进度吗？</p>
                        <div className="flex gap-3">
                          <button
                            onClick={() => setShowConfirm(false)}
                            className="flex-1 py-3 px-4 rounded-xl font-bold bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all"
                          >
                            取消
                          </button>
                          <button
                            onClick={confirmReset}
                            className="flex-1 py-3 px-4 rounded-xl font-bold bg-red-500 text-white hover:bg-red-600 transition-all"
                          >
                            确认重置
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default ParentPanel;
