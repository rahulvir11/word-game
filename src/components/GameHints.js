'use client';

import { motion } from 'framer-motion';

export default function GameHints({ 
  gameOver, 
  wordComplete, 
  filledSlots, 
  currentWord, 
  nextRequiredLetter, 
  timeLeft,
  animationsEnabled = true
}) {
  return (
    <>
      {/* Next Required Letter Hint */}
      {!gameOver && !wordComplete && filledSlots.length < currentWord.length && (
        <motion.div 
          className="text-sm sm:text-lg text-gray-300 mb-2 sm:mb-4"
         
        >
          Next letter: <span className="font-bold text-blue-400 text-lg sm:text-xl">{nextRequiredLetter}</span>
        </motion.div>
      )}

      {/* Word Complete Message */}
      {wordComplete && (
        <motion.div
          className="text-3xl font-bold text-green-400 text-center mb-4"
          initial={animationsEnabled ? { scale: 0, opacity: 0, rotate: -10 } : { scale: 1, opacity: 1, rotate: 0 }}
          animate={{ 
            scale: 1, 
            opacity: 1, 
            rotate: 0
          }}
          transition={animationsEnabled ? { 
            type: "spring", 
            damping: 10,
            stiffness: 200,
            bounce: 0.7
          } : { duration: 0 }}
        >
          🎉 Word Complete! +{timeLeft * 10} points! 🎉
        </motion.div>
      )}
    </>
  );
}
