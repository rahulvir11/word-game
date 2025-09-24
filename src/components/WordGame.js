'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import ScoreModal from './ScoreModal';
import SettingsModal from './SettingsModal';
import SharedScoreDisplay from './SharedScoreDisplay';
import WordDisplay from './WordDisplay';
import LetterGrid from './LetterGrid';
import GameHints from './GameHints';
import { useLetterGrid } from '../hooks/useLetterGrid';
import { useGameTimer } from '../hooks/useGameTimer';
import { useGameSettings } from '../hooks/useGameSettings';
import { useWordSelection } from '../hooks/useWordSelection';


export default function WordGame() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [filledSlots, setFilledSlots] = useState([]);
  const [usedLetterIndexes, setUsedLetterIndexes] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [shakeKey, setShakeKey] = useState(null);
  const [wordComplete, setWordComplete] = useState(false);
  const [sharedScoreInfo, setSharedScoreInfo] = useState(null);
  const [isClient, setIsClient] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const urlParamsProcessed = useRef(false);

  // Custom hooks
  const { words: WORDS, generateNewWords, setCustomWords } = useWordSelection();
  const currentWord = WORDS?.[currentWordIndex] || WORDS?.[0] || 'APPLE'; // Multiple fallbacks
  const currentLetterIndex = filledSlots.length;
  const nextRequiredLetter = currentWord && currentLetterIndex < currentWord.length 
    ? currentWord[currentLetterIndex] 
    : null;

  // More custom hooks
  const letterGrid = useLetterGrid(currentWord);
  const { settings, updateSettings, getDifficultyTime, playSound  } = useGameSettings();
  
  // Determine if this is a shared game (only after client hydration to prevent SSR mismatch)
  const isSharedGame = isClient && sharedScoreInfo !== null;
  
  const moveToNextRound = useCallback(() => {
    if (currentWordIndex < WORDS.length - 1) {
      setCurrentWordIndex(prev => prev + 1);
      setFilledSlots([]);
      setUsedLetterIndexes([]);
      setWordComplete(false);
      // Timer will reset automatically via useEffect in useGameTimer
    } else {
      // Game over
      setGameOver(true);
      setIsModalOpen(true);
    }
  }, [currentWordIndex]);

  const { timeLeft, resetTimer } = useGameTimer(gameOver, wordComplete, moveToNextRound, currentWordIndex, getDifficultyTime());

  // Client-side hydration check
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Handle URL params for sharing
  useEffect(() => {
    if (!isClient || urlParamsProcessed.current) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const sharedName = urlParams.get('name');
    const sharedScore = urlParams.get('score');
    const sharedWords = urlParams.get('words');
    const sharedDifficulty = urlParams.get('difficulty');

    if (sharedName && sharedScore && sharedWords) {
      const wordsArray = sharedWords.split(',');
      setSharedScoreInfo({
        name: sharedName,
        score: parseInt(sharedScore),
        words: wordsArray
      });
      // Set the custom words for this game
      setCustomWords(wordsArray);
      urlParamsProcessed.current = true;
    }
  }, [isClient, setCustomWords]);

  // Separate useEffect for difficulty setting to prevent hydration issues
  useEffect(() => {
    if (!isClient || !sharedScoreInfo) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const sharedDifficulty = urlParams.get('difficulty');
    
    if (sharedDifficulty && ['EASY', 'MEDIUM', 'HARD', 'EXPERT'].includes(sharedDifficulty)) {
      updateSettings(prevSettings => ({
        ...prevSettings,
        difficulty: sharedDifficulty
      }));
    }
  }, [isClient, sharedScoreInfo, updateSettings]);

  const handleLetterClick = (letter, clickedIndex) => {
    if (usedLetterIndexes.includes(clickedIndex) || gameOver || wordComplete || !nextRequiredLetter) return;

    

    if (letter === nextRequiredLetter) {
      const newFilledSlots = [...filledSlots, letter];
      setFilledSlots(newFilledSlots);
      setUsedLetterIndexes([...usedLetterIndexes, clickedIndex]);

      // Base score for correct letter
      setScore(prev => prev + 5);
      playSound('click', '/sounds/click.mp3');

      if (newFilledSlots.length === currentWord.length) {
        // Word completed
        const currentTimeLeft = timeLeft;
        const roundBonus = currentTimeLeft * 10; // Bonus for speed
        setScore(prev => prev + roundBonus);
        setWordComplete(true);

      
        playSound('completion', '/sounds/success.mp3');
        

        setTimeout(() => {
          moveToNextRound();
        }, 2000);
      }
    } else {
      // Incorrect letter
      setShakeKey(letter);
     // Play click sound
    playSound('click', '/sounds/error.mp3');
      setTimeout(() => setShakeKey(null), 500);
    }
  };

  const resetGame = () => {
    // If we have shared score info, redirect to home instead of resetting
    if (sharedScoreInfo) {
      window.location.href = '/';
      return;
    }
    
    generateNewWords(); // Generate new random words for the next game
    setCurrentWordIndex(0);
    setFilledSlots([]);
    setUsedLetterIndexes([]);
    resetTimer();
    setScore(0);
    setGameOver(false);
    setIsModalOpen(false);
    setWordComplete(false);
  };

  const shareScore = () => {
    const playerName = prompt("Enter your name for sharing:") || "Player";
    const shareUrl = `${window.location.origin}${window.location.pathname}?name=${encodeURIComponent(playerName)}&score=${score}&words=${WORDS.join(',')}&difficulty=${settings.difficulty}`;
    navigator.clipboard.writeText(shareUrl);
    alert(`Score link copied to clipboard! Words played: ${WORDS.join(', ')} (Difficulty: ${settings.difficulty})`);
  };

  const handleSettingsClick = () => {
    setIsSettingsOpen(true);
  };

  // Don't render until we have words to prevent hydration issues
  if (!currentWord || WORDS.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center text-white">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex flex-col items-center justify-center p-2 sm:p-4 text-white relative overflow-hidden">
      {/* Modern Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-96 sm:h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-96 sm:h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-96 sm:h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>
      
      {/* Content Wrapper with Glass Effect */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col h-full justify-center py-2">
      
      {/* Shared Score Display */}
      <SharedScoreDisplay 
        sharedScoreInfo={sharedScoreInfo} 
        currentScore={score} 
      />
      

      {/* Word Display */}
      <WordDisplay 
        currentWord={currentWord}
        filledSlots={filledSlots}
        wordComplete={wordComplete}
        currentWordIndex={currentWordIndex}
        timeLeft={timeLeft}
        onSettingsClick={handleSettingsClick}
        WORDS={WORDS}
        animationsEnabled={settings.animationsEnabled}
      />

      {/* Letter Grid */}
      <div className='mx-auto'>
      <LetterGrid 
        letterGrid={letterGrid}
        currentWordIndex={currentWordIndex}
        onLetterClick={handleLetterClick}
        usedLetterIndexes={usedLetterIndexes}
        gameOver={gameOver}
        wordComplete={wordComplete}
        currentWord={currentWord}
        animationsEnabled={settings.animationsEnabled}
        difficulty={settings.difficulty}
      />
      {/* Game Hints */}
      <GameHints 
        gameOver={gameOver}
        wordComplete={wordComplete}
        filledSlots={filledSlots}
        currentWord={currentWord}
        nextRequiredLetter={nextRequiredLetter}
        timeLeft={timeLeft}
        animationsEnabled={settings.animationsEnabled}
      />
</div>
      
      

      {/* Score Modal */}
      <ScoreModal
        isOpen={isModalOpen}
        score={score}
        onClose={() => setIsModalOpen(false)}
        onPlayAgain={resetGame}
        onShare={shareScore}
        animationsEnabled={settings.animationsEnabled}
        isSharedGame={isSharedGame}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSettingsChange={updateSettings}
        resetGame={resetGame}
      />
      
      </div>
    </div>
  );
}
