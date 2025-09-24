'use client';

import { useState, useEffect, useCallback } from 'react';

export function useGameTimer(gameOver, wordComplete, moveToNextRound, currentWordIndex, roundTime = 30) {
  const [timeLeft, setTimeLeft] = useState(roundTime);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const resetTimer = useCallback(() => {
    setTimeLeft(roundTime);
  }, [roundTime]);

  // Timer countdown
  useEffect(() => {
    if (!isClient || gameOver || wordComplete) return;

    if (timeLeft <= 0) {
      // Time's up for this round
      moveToNextRound();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          return 0; // Let the effect above handle moveToNextRound
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isClient, timeLeft, gameOver, wordComplete, moveToNextRound]);

  // Reset timer when currentWordIndex changes (new round started)
  useEffect(() => {
    setTimeLeft(roundTime);
  }, [currentWordIndex, roundTime]);

  return { timeLeft, resetTimer };
}
