'use client';

import { useState, useEffect, useMemo } from 'react';

const WORD_POOL = [
  'APPLE', 'BANANA', 'ORANGE', 'GRAPE', 'LEMON', 'PEACH', 'BERRY', 'MELON',
  'CHAIR', 'TABLE', 'COUCH', 'DESK', 'SHELF', 'LAMP', 'MIRROR', 'WINDOW',
  'HOUSE', 'SCHOOL', 'STORE', 'PARK', 'BEACH', 'MOUNTAIN', 'RIVER', 'FOREST',
  'DOG', 'CAT', 'BIRD', 'FISH', 'HORSE', 'RABBIT', 'TIGER', 'LION',
  'BOOK', 'PEN', 'PAPER', 'PHONE', 'WATCH', 'KEY', 'WALLET', 'BAG',
  'CAR', 'BIKE', 'TRAIN', 'PLANE', 'BOAT', 'BUS', 'TRUCK', 'METRO',
  'PIZZA', 'BREAD', 'CHEESE', 'MILK', 'WATER', 'JUICE', 'COFFEE', 'TEA',
  'SHIRT', 'PANTS', 'DRESS', 'SHOES', 'HAT', 'COAT', 'BELT', 'RING',
  'RED', 'BLUE', 'GREEN', 'YELLOW', 'BLACK', 'WHITE', 'PINK', 'PURPLE',
  'HAPPY', 'SMILE', 'LAUGH', 'DANCE', 'SING', 'PLAY', 'JUMP', 'RUN',
  'CLOUD', 'RAIN', 'SNOW', 'WIND', 'STORM', 'THUNDER', 'SHINE', 'BRIGHT',
  'GAME', 'SPORT', 'MUSIC', 'ART', 'DRAW', 'PAINT', 'WRITE', 'READ',
  'FRIEND', 'FAMILY', 'LOVE', 'HEART', 'DREAM', 'HOPE', 'WISH', 'MAGIC'
];

export function useWordSelection() {
  const [isClient, setIsClient] = useState(false);
  const [gameWords, setGameWords] = useState([]);
  const [hasCustomWords, setHasCustomWords] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Use fixed words for SSR to avoid hydration mismatch
  const defaultWords = ['APPLE', 'BANANA', 'ORANGE'];

  // Generate random words only on client side after hydration
  useEffect(() => {
    if (isClient && !hasCustomWords) {
      const shuffled = [...WORD_POOL].sort(() => 0.5 - Math.random());
      const randomWords = shuffled.slice(0, 3);
      setGameWords(randomWords);
    }
  }, [isClient, hasCustomWords]);

  // Function to set custom words (from URL params)
  const setCustomWords = (words) => {
    setGameWords(words);
    setHasCustomWords(true);
  };

  // Function to generate new set of words
  const generateNewWords = () => {
    if (!isClient) return defaultWords;
    
    setHasCustomWords(false); // Reset custom words flag
    const shuffled = [...WORD_POOL].sort(() => 0.5 - Math.random());
    const newWords = shuffled.slice(0, 3);
    setGameWords(newWords);
    return newWords;
  };

  return {
    words: isClient ? gameWords : defaultWords,
    generateNewWords,
    setCustomWords,
    totalWordsAvailable: WORD_POOL.length,
    isClient,
    hasCustomWords
  };
}
