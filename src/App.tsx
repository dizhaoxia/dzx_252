import React, { useEffect } from 'react';
import { useGameStore } from './store/gameStore';
import { soundManager } from './utils/soundManager';
import { voiceManager } from './utils/voiceManager';
import {
  Background,
  ProgressBar,
  TreasureChest,
  SpellingArea,
  LetterButtons,
  SubmitButton,
  NextChestButton,
  ErrorMessage,
  CoinEffect,
  VictoryCelebration,
  ModeToggle,
  ParentPanel,
  Gallery,
  GalleryButton,
  Certificate,
} from './components';

function App() {
  const {
    musicEnabled,
    soundEnabled,
    voiceEnabled,
    isChestOpen,
    currentChestIndex,
    chestWords,
    inputMode,
  } = useGameStore();

  useEffect(() => {
    soundManager.setMusicEnabled(musicEnabled);
    soundManager.setSoundEnabled(soundEnabled);
    voiceManager.setEnabled(voiceEnabled);
    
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

  useEffect(() => {
    voiceManager.setEnabled(voiceEnabled);
  }, [voiceEnabled]);

  const handleChestOpen = React.useCallback(() => {
  }, []);

  const currentWord = chestWords[currentChestIndex];

  return (
    <div className="min-h-screen relative">
      <Background />
      
      <div className="relative z-10 min-h-screen flex flex-col">
        <GalleryButton />

        <header className="text-center py-2 px-3 flex-shrink-0 pt-16 md:pt-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white drop-shadow-lg mb-1">
            {inputMode === 'pinyin' ? '🏝️ 拼音冒险岛' : '🏝️ 注音冒险岛'}
          </h1>
          <p className="text-white/90 text-xs sm:text-sm md:text-base drop-shadow">
            点击{inputMode === 'pinyin' ? '字母' : '符号'}，打开宝箱，收集星星！
          </p>
        </header>

        <div className="flex-shrink-0 px-3 pt-2">
          <ModeToggle />
          <ProgressBar />
        </div>

        <main className="flex-1 overflow-y-auto overflow-x-hidden px-3 pb-4 scroll-smooth">
          <div className="flex flex-col items-center gap-3 max-w-2xl mx-auto">
            <TreasureChest onChestOpen={handleChestOpen} />
            
            <div className="w-full space-y-3">
              {currentWord && (
                <div className="text-center">
                  <p className="text-white text-lg md:text-xl font-bold drop-shadow-lg">
                    请拼写：
                    <span className="ml-2 bg-white/20 px-3 py-1 rounded-lg">
                      {inputMode === 'pinyin' ? currentWord.pinyinDisplay : currentWord.zhuyin.join(' ')}
                    </span>
                  </p>
                </div>
              )}
              
              <SpellingArea />
              <LetterButtons />
              
              <div className="h-12 sm:h-14 flex items-center justify-center">
                {!isChestOpen ? <SubmitButton /> : <NextChestButton />}
              </div>
            </div>
          </div>
        </main>

        <footer className="text-center py-2 px-3 flex-shrink-0">
          <p className="text-white/70 text-xs">
            💡 点击黄色发光的按钮可以按顺序拼写哦！
          </p>
        </footer>
      </div>

      <ParentPanel />
      <Gallery />
      <Certificate />
      <ErrorMessage />
      <CoinEffect />
      <VictoryCelebration />
    </div>
  );
}

export default App;
