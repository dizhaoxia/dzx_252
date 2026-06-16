import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundManager } from '../utils/soundManager';

interface Coin {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
}

const CoinEffect: React.FC = () => {
  const { isChestOpen } = useGameStore();
  const [coins, setCoins] = useState<Coin[]>([]);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    if (isChestOpen && !hasPlayed) {
      setHasPlayed(true);
      const newCoins: Coin[] = [];
      
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const distance = 100 + Math.random() * 80;
        newCoins.push({
          id: Date.now() + i,
          x: 0,
          y: 0,
          tx: Math.cos(angle) * distance,
          ty: Math.sin(angle) * distance - 50,
        });
      }
      
      setCoins(newCoins);
      
      const coinInterval = setInterval(() => {
        soundManager.playCoin();
      }, 80);
      
      setTimeout(() => clearInterval(coinInterval), 12 * 80);
      
      setTimeout(() => {
        setCoins([]);
      }, 1500);
    } else if (!isChestOpen) {
      setHasPlayed(false);
    }
  }, [isChestOpen, hasPlayed]);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 flex items-center justify-center">
      <AnimatePresence>
        {coins.map((coin) => (
          <motion.div
            key={coin.id}
            initial={{ x: 0, y: 0, scale: 0, rotate: 0 }}
            animate={{
              x: coin.tx,
              y: coin.ty,
              scale: [0, 1.2, 1],
              rotate: 720,
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="coin"
          >
            ¥
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default CoinEffect;
