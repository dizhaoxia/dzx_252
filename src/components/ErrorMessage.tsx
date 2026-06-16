import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

const ErrorMessage: React.FC = () => {
  const { showError, correctAnswer, hideError } = useGameStore();

  useEffect(() => {
    if (showError) {
      soundManager.playError();
      const timer = setTimeout(() => {
        hideError();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showError, hideError]);

  return (
    <AnimatePresence>
      {showError && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.8 }}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50"
        >
          <div className="bg-white rounded-3xl p-6 shadow-2xl border-4 border-red-400 max-w-sm mx-4">
            <div className="text-6xl text-center mb-4">😅</div>
            <p className="text-2xl font-bold text-center text-gray-700 mb-2">
              再试一次哦！
            </p>
            {correctAnswer && (
              <p className="text-lg text-center text-gray-500">
                正确答案是：
                <span className="text-green-600 font-bold ml-1">
                  {correctAnswer}
                </span>
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ErrorMessage;
