import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

interface Balloon {
  id: number;
  x: number;
  color: string;
  delay: number;
}

const balloonColors = [
  'linear-gradient(135deg, #ff6b6b 0%, #ee5a5a 100%)',
  'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)',
  'linear-gradient(135deg, #ffe66d 0%, #ffd93d 100%)',
  'linear-gradient(135deg, #a8e6cf 0%, #88d8b0 100%)',
  'linear-gradient(135deg, #ff8a80 0%, #ff5252 100%)',
  'linear-gradient(135deg, #b388ff 0%, #7c4dff 100%)',
  'linear-gradient(135deg, #82b1ff 0%, #448aff 100%)',
  'linear-gradient(135deg, #ff80ab 0%, #ff4081 100%)',
];

const VictoryCelebration: React.FC = () => {
  const { showVictory, resetGame, showHiddenIsland, startHiddenIsland, setShowVictory, setCurrentView } = useGameStore();
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    if (showVictory && !hasPlayed) {
      setHasPlayed(true);
      soundManager.playVictory();
      
      const newBalloons: Balloon[] = [];
      for (let i = 0; i < 20; i++) {
        newBalloons.push({
          id: Date.now() + i,
          x: Math.random() * 100,
          color: balloonColors[i % balloonColors.length],
          delay: i * 0.1,
        });
      }
      setBalloons(newBalloons);
    }
  }, [showVictory, hasPlayed]);

  const handlePlayAgain = () => {
    setHasPlayed(false);
    setBalloons([]);
    resetGame();
  };

  const handleHiddenIsland = () => {
    setHasPlayed(false);
    setBalloons([]);
    setShowVictory(false);
    startHiddenIsland();
  };

  const handleCertificate = () => {
    setShowVictory(false);
    setCurrentView('certificate');
  };

  return (
    <AnimatePresence>
      {showVictory && (
        <>
          {balloons.map((balloon) => (
            <motion.div
              key={balloon.id}
              initial={{ y: '100vh', opacity: 0, scale: 0.5 }}
              animate={{
                y: '-30vh',
                opacity: [0, 1, 1, 0],
                scale: [0.5, 1, 1, 0.8],
              }}
              transition={{
                duration: 4,
                delay: balloon.delay,
                ease: 'easeOut',
              }}
              className="balloon"
              style={{
                left: `${balloon.x}%`,
                background: balloon.color,
              }}
            />
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.8 }}
              className="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-3xl p-6 md:p-8 max-w-md mx-4 text-center shadow-2xl border-4 border-yellow-400 max-h-[90vh] overflow-y-auto"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-8xl mb-4"
              >
                👑
              </motion.div>
              
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="text-4xl font-bold text-yellow-700 mb-2"
              >
                冒险王！
              </motion.h1>
              
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.4 }}
                className="text-xl text-yellow-600 mb-6"
              >
                {showHiddenIsland
                  ? '恭喜你通关隐藏冒险岛！🎉🎉🎉'
                  : '恭喜你集齐了所有星星！⭐⭐⭐⭐⭐'}
              </motion.p>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.6 }}
                className="flex gap-2 md:gap-3 justify-center text-4xl md:text-5xl mb-6"
              >
                {['🎉', '🏆', '🎊', '🎈', '🎁'].map((emoji, i) => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 0.5, delay: 1.8 + i * 0.1, repeat: Infinity }}
                  >
                    {emoji}
                  </motion.span>
                ))}
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 2 }}
                className="space-y-3"
              >
                {!showHiddenIsland && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleHiddenIsland}
                    className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xl font-bold rounded-full shadow-xl hover:from-purple-600 hover:to-indigo-600 transition-all"
                  >
                    🏴‍☠️ 挑战隐藏冒险岛
                  </motion.button>
                )}

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCertificate}
                  className="w-full px-6 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xl font-bold rounded-full shadow-xl hover:from-amber-600 hover:to-orange-600 transition-all"
                >
                  🏆 领取冒险王证书
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePlayAgain}
                  className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xl font-bold rounded-full shadow-xl hover:from-pink-600 hover:to-rose-600 transition-all"
                >
                  🔄 再玩一次
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default VictoryCelebration;
