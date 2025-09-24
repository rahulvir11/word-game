'use client';

import { useMemo, useState, useEffect } from 'react';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function useLetterGrid(currentWord) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return useMemo(() => {
    if (!currentWord) {
      // Return empty array if no current word
      return [];
    }

    if (!isClient) {
      // Return a deterministic grid for SSR
      const wordLetters = currentWord.split('');
      const uniqueWordLetters = [...new Set(wordLetters)];
      const remainingLetters = ALPHABET.filter(letter => !uniqueWordLetters.includes(letter));
      const targetGridSize = 20;
      const randomLettersNeeded = Math.max(0, targetGridSize - wordLetters.length);
      const deterministicLetters = remainingLetters.slice(0, randomLettersNeeded);
      return [...wordLetters, ...deterministicLetters];
    }

    // Client-side random generation
    const wordLetters = currentWord.split('');
    const uniqueWordLetters = [...new Set(wordLetters)];
    const remainingLetters = ALPHABET.filter(letter => !uniqueWordLetters.includes(letter));
    
    const targetGridSize = 20;
    const randomLettersNeeded = Math.max(0, targetGridSize - wordLetters.length);
    
    let randomLetters = remainingLetters.sort(() => 0.5 - Math.random()).slice(0, randomLettersNeeded);
    
    while (randomLetters.length < randomLettersNeeded) {
      const extraLetter = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
      randomLetters.push(extraLetter);
    }
    
    return [...wordLetters, ...randomLetters].sort(() => 0.5 - Math.random());
  }, [currentWord, isClient]);
}
