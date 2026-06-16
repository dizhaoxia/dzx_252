import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

const Certificate: React.FC = () => {
  const { currentView, setCurrentView, inputMode, unlockedWords, stats } = useGameStore();
  const certificateRef = useRef<HTMLDivElement>(null);
  const isOpen = currentView === 'certificate';

  const handleClose = () => {
    soundManager.playClick();
    setCurrentView('game');
  };

  const handleDownload = async () => {
    soundManager.playClick();
    if (!certificateRef.current) return;

    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const element = certificateRef.current;
      const rect = element.getBoundingClientRect();
      const scale = 2;
      canvas.width = rect.width * scale;
      canvas.height = rect.height * scale;
      ctx.scale(scale, scale);

      const gradient = ctx.createLinearGradient(0, 0, 0, rect.height);
      gradient.addColorStop(0, '#fef3c7');
      gradient.addColorStop(0.5, '#fffbeb');
      gradient.addColorStop(1, '#fef3c7');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, rect.width, rect.height);

      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, rect.width - 20, rect.height - 20);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.strokeRect(20, 20, rect.width - 40, rect.height - 40);

      ctx.fillStyle = '#92400e';
      ctx.font = 'bold 32px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🏆 拼 音 冒 险 王 🏆', rect.width / 2, 70);

      ctx.fillStyle = '#78350f';
      ctx.font = '20px sans-serif';
      ctx.fillText('荣 誉 证 书', rect.width / 2, 105);

      ctx.fillStyle = '#92400e';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('🎉 恭 喜 小 朋 友 🎉', rect.width / 2, 155);

      ctx.fillStyle = '#78350f';
      ctx.font = '18px sans-serif';
      ctx.fillText(`成功完成了所有宝箱挑战！`, rect.width / 2, 190);

      ctx.fillStyle = '#92400e';
      ctx.font = 'bold 22px sans-serif';
      const modeText = inputMode === 'pinyin' ? '拼音' : '注音';
      ctx.fillText(`精通了${modeText}冒险！`, rect.width / 2, 225);

      ctx.fillStyle = '#78350f';
      ctx.font = '16px sans-serif';
      ctx.fillText(`解锁宝箱：${unlockedWords.length} 个`, rect.width / 2, 265);
      const accuracy = stats.totalAttempts > 0
        ? Math.round((stats.correctAttempts / stats.totalAttempts) * 100)
        : 0;
      ctx.fillText(`正确率：${accuracy}%`, rect.width / 2, 290);

      ctx.fillStyle = '#92400e';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('⭐⭐⭐⭐⭐', rect.width / 2, 330);

      const today = new Date();
      const dateStr = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日`;
      ctx.fillStyle = '#78350f';
      ctx.font = '14px sans-serif';
      ctx.fillText(dateStr, rect.width / 2, 365);

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `拼音冒险王证书_${dateStr}.png`;
      link.href = dataUrl;
      link.click();
    } catch (e) {
      console.log('Download failed, trying fallback');
      alert('请使用截图功能保存您的荣誉证书！');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="max-w-lg w-full">
              <div
                ref={certificateRef}
                className="bg-gradient-to-b from-amber-100 via-yellow-50 to-amber-100 rounded-3xl p-6 md:p-8 shadow-2xl border-8 border-double border-amber-500 relative overflow-hidden"
              >
                <div className="absolute top-2 left-2 text-4xl">🌟</div>
                <div className="absolute top-2 right-2 text-4xl">🌟</div>
                <div className="absolute bottom-2 left-2 text-4xl">🌟</div>
                <div className="absolute bottom-2 right-2 text-4xl">🌟</div>

                <div className="text-center">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-6xl md:text-7xl mb-2"
                  >
                    🏆
                  </motion.div>

                  <h1 className="text-3xl md:text-4xl font-bold text-amber-800 mb-2">
                    拼音冒险王
                  </h1>
                  <p className="text-xl text-amber-700 mb-6 font-semibold">
                    荣 誉 证 书
                  </p>

                  <div className="bg-white/60 rounded-2xl p-4 md:p-6 mb-6 border-4 border-amber-300">
                    <p className="text-2xl font-bold text-amber-800 mb-3">
                      🎉 恭喜小朋友 🎉
                    </p>
                    <p className="text-lg text-amber-700 mb-2">
                      成功完成了所有宝箱挑战！
                    </p>
                    <p className="text-xl font-bold text-purple-700 mb-4">
                      精通了{inputMode === 'pinyin' ? '拼音' : '注音'}冒险！
                    </p>

                    <div className="flex justify-center gap-8 text-amber-800">
                      <div className="text-center">
                        <p className="text-3xl font-bold">{unlockedWords.length}</p>
                        <p className="text-sm">解锁宝箱</p>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold">
                          {stats.totalAttempts > 0
                            ? Math.round((stats.correctAttempts / stats.totalAttempts) * 100)
                            : 0}%
                        </p>
                        <p className="text-sm">正确率</p>
                      </div>
                    </div>
                  </div>

                  <div className="text-4xl mb-4">
                    ⭐⭐⭐⭐⭐
                  </div>

                  <p className="text-amber-600 text-sm">
                    {new Date().getFullYear()}年{new Date().getMonth() + 1}月{new Date().getDate()}日
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-6 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownload}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-lg font-bold rounded-full shadow-xl hover:from-green-600 hover:to-emerald-600 transition-all"
                >
                  📥 下载证书
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleClose}
                  className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-lg font-bold rounded-full shadow-xl hover:from-purple-600 hover:to-pink-600 transition-all"
                >
                  🔄 继续游戏
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Certificate;
