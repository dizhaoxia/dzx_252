import React, { useEffect } from 'react';
import { useGameStore } from './store/gameStore';
import { soundManager } from './utils/soundManager';
import Background from './components/Background';
import ProgressBar from './components/ProgressBar';
import TreasureChest from './components/TreasureChest';
import SpellingArea from './components/SpellingArea';
import LetterButtons from './components/LetterButtons';
import SubmitButton from './components/SubmitButton';
import NextChestButton from './components/NextChestButton';
import ErrorMessage from './components/ErrorMessage';
import CoinEffect from './components/CoinEffect';
import VictoryCelebration from './components/VictoryCelebration';
import SettingsPanel from './components/SettingsPanel';

function App() {
  const { musicEnabled, soundEnabled, isChestOpen, currentChestIndex } = useGameStore();

  useEffect(() => {
    soundManager.setMusicEnabled(musicEnabled);
    soundManager.setSoundEnabled(soundEnabled);
    
    const handleInteraction = () => {
      soundManager.playBackgroundMusic();
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('touchstart', handleInteraction);

    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };
  }, []);

  useEffect(() => {
    soundManager.setMusicEnabled(musicEnabled);
  }, [musicEnabled]);

  useEffect(() => {
    soundManager.setSoundEnabled(soundEnabled);
  }, [soundEnabled]);

  const handleChestOpen = React.useCallback(() => {
    // Additional logic when chest opens can go here
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Background />
      
      <div className="relative z-10 min-h-screen flex flex-col py-4 px-4">
        <header className="text-center mb-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg mb-2">
            🏝️ 拼音冒险岛
          </h1>
          <p className="text-white/90 text-lg drop-shadow">
            点击字母，打开宝箱，收集星星！
          </p>
        </header>

        <ProgressBar />

        <main className="flex-1 flex flex-col items-center justify-center gap-6 max-w-2xl mx-auto w-full">
          <TreasureChest onChestOpen={handleChestOpen} />
          
          <div className="w-full space-y-4">
            <SpellingArea />
            <LetterButtons />
            
            <div className="h-16 flex items-center justify-center">
              {!isChestOpen ? <SubmitButton /> : <NextChestButton />}
            </div>
          </div>
        </main>

        <footer className="text-center mt-4">
          <p className="text-white/70 text-sm">
            💡 点击黄色发光的按钮可以按顺序拼写哦！
          </p>
        </footer>
      </div>

      <SettingsPanel />
      <ErrorMessage />
      <CoinEffect />
      <VictoryCelebration />
    </div>
  );
}

export default App;
