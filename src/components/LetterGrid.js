'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

export default function LetterGrid({ 
  letterGrid, 
  currentWordIndex, 
  onLetterClick, 
  usedLetterIndexes, 
  gameOver, 
  wordComplete, 
  currentWord,
  animationsEnabled = true,
  difficulty = 'MEDIUM'
}) {
  // Get difficulty-based styles (memoized for performance)
  const difficultyStyles = useMemo(() => {
    switch (difficulty) {
      case 'EASY':
        return {
          opacity: 0.9,
          usedOpacity: 0.6,
          scale: { hover: 1.12, tap: 0.88 },
          rotation: { hover: 3, tap: -2 },
          animationDelay: 0.04,
          colors: {
            activeWord: 'from-green-400/40 to-emerald-500/40 border-green-400/60 hover:border-green-300/80 text-green-100 shadow-green-500/30',
            inactive: 'from-blue-400/40 to-indigo-500/40 border-blue-400/60 hover:border-blue-300/80 text-blue-100 shadow-blue-500/30'
          }
        };
      case 'MEDIUM':
        return {
          opacity: 0.8,
          usedOpacity: 0.5,
          scale: { hover: 1.08, tap: 0.92 },
          rotation: { hover: 2, tap: -1 },
          animationDelay: 0.03,
          colors: {
            activeWord: 'from-cyan-500/30 to-blue-500/30 border-cyan-400/50 text-cyan-200 shadow-cyan-500/25',
            inactive: 'from-purple-500/30 to-pink-500/30 border-purple-400/50 hover:border-purple-300/70 text-purple-200 shadow-purple-500/25'
          }
        };
      case 'HARD':
        return {
          opacity: 0.7,
          usedOpacity: 0.4,
          scale: { hover: 1.05, tap: 0.95 },
          rotation: { hover: 1, tap: -0.5 },
          animationDelay: 0.02,
          colors: {
            activeWord: 'from-orange-500/25 to-red-500/25 border-orange-400/40 hover:border-orange-300/60 text-orange-200 shadow-orange-500/20',
            inactive: 'from-violet-500/25 to-purple-600/25 border-violet-400/40 hover:border-violet-300/60 text-violet-200 shadow-violet-500/20'
          }
        };
      case 'EXPERT':
        return {
          opacity: 0.6,
          usedOpacity: 0.3,
          scale: { hover: 1.03, tap: 0.97 },
          rotation: { hover: 0.5, tap: -0.25 },
          animationDelay: 0.01,
          colors: {
            activeWord: 'from-gray-600/20 to-slate-700/20 border-gray-500/30 text-gray-300 shadow-gray-600/15',
            inactive: 'from-gray-600/20 to-slate-700/20 border-gray-500/30 text-gray-300 shadow-gray-600/15'
          }
        };
      default:
        return {
          opacity: 0.8,
          usedOpacity: 0.5,
          scale: { hover: 1.08, tap: 0.92 },
          rotation: { hover: 2, tap: -1 },
          animationDelay: 0.03,
          colors: {
            activeWord: 'from-cyan-500/30 to-blue-500/30 border-cyan-400/50 text-cyan-200 shadow-cyan-500/25',
            inactive: 'from-purple-500/30 to-pink-500/30 border-purple-400/50 hover:border-purple-300/70 text-purple-200 shadow-purple-500/25'
          }
        };
    }
  }, [difficulty]);

  return (
    <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2 sm:gap-3 max-w-4xl mb-4 sm:mb-6">
      {letterGrid?.map((letter, index) => {
        const isUsed = usedLetterIndexes?.includes(index);
        const isInCurrentWord = currentWord?.includes(letter);
        const isInteractive = !isUsed && !gameOver && !wordComplete;
        
        return (
          <motion.button
            key={`${currentWordIndex}-${letter}-${index}`}
            onClick={() => onLetterClick?.(letter, index)}
            disabled={isUsed || gameOver || wordComplete}
            style={{
              opacity: isUsed ? difficultyStyles.usedOpacity : difficultyStyles.opacity
            }}
            className={`
              relative w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-lg transition-all duration-150 overflow-hidden backdrop-blur-sm
              ${isUsed
                ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed border-2 border-gray-600/30 shadow-inner' 
                : isInCurrentWord
                  ? `bg-gradient-to-br ${difficultyStyles.colors.activeWord} cursor-pointer shadow-lg border-2`
                  : `bg-gradient-to-br ${difficultyStyles.colors.inactive} cursor-pointer shadow-lg border-2`
              }
            `}
            initial={animationsEnabled ? { scale: 0, rotate: 0, opacity: 0 } : { scale: 1, rotate: 0, opacity: 1 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={animationsEnabled ? { 
              delay: index * difficultyStyles.animationDelay,
              type: "spring",
              damping: difficulty === 'EXPERT' ? 25 : difficulty === 'HARD' ? 22 : 20,
              stiffness: difficulty === 'EXPERT' ? 300 : difficulty === 'HARD' ? 350 : 400,
              bounce: difficulty === 'EXPERT' ? 0.3 : difficulty === 'HARD' ? 0.4 : 0.6
            } : { duration: 0 }}
            whileHover={animationsEnabled && isInteractive ? { 
              scale: difficultyStyles.scale.hover,
              y: difficulty === 'EXPERT' ? -1 : difficulty === 'HARD' ? -2 : -3,
              rotate: difficultyStyles.rotation.hover,
              boxShadow: difficulty === 'EXPERT' 
                ? "0 4px 15px rgba(0,0,0,0.2)" 
                : difficulty === 'HARD'
                ? "0 6px 20px rgba(0,0,0,0.25)"
                : "0 8px 25px rgba(0,0,0,0.3)",
              transition: { duration: 0.1, type: "tween" }
            } : {}}
            whileTap={animationsEnabled && isInteractive ? { 
              scale: difficultyStyles.scale.tap,
              rotate: difficultyStyles.rotation.tap,
              transition: { duration: 0.05, type: "tween" }
            } : {}}
          >
            {/* Animated Background for Active Letters */}
            {!isUsed && (
              <motion.div
                className="absolute inset-0 opacity-30"
                animate={{
                  background: isInCurrentWord
                    ? difficulty === 'EASY'
                      ? [
                          "linear-gradient(135deg, rgba(34, 197, 94, 0.3) 0%, rgba(16, 185, 129, 0.3) 100%)",
                          "linear-gradient(135deg, rgba(52, 211, 153, 0.4) 0%, rgba(5, 150, 105, 0.4) 100%)",
                          "linear-gradient(135deg, rgba(34, 197, 94, 0.3) 0%, rgba(16, 185, 129, 0.3) 100%)"
                        ]
                      : difficulty === 'MEDIUM'
                      ? [
                          "linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)",
                          "linear-gradient(135deg, rgba(34, 211, 238, 0.3) 0%, rgba(79, 70, 229, 0.3) 100%)",
                          "linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)"
                        ]
                      : difficulty === 'HARD'
                      ? [
                          "linear-gradient(135deg, rgba(249, 115, 22, 0.2) 0%, rgba(239, 68, 68, 0.2) 100%)",
                          "linear-gradient(135deg, rgba(251, 146, 60, 0.3) 0%, rgba(220, 38, 38, 0.3) 100%)",
                          "linear-gradient(135deg, rgba(249, 115, 22, 0.2) 0%, rgba(239, 68, 68, 0.2) 100%)"
                        ]
                      : [ // EXPERT
                          "linear-gradient(135deg, rgba(220, 38, 38, 0.15) 0%, rgba(190, 18, 60, 0.15) 100%)",
                          "linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(157, 23, 77, 0.2) 100%)",
                          "linear-gradient(135deg, rgba(220, 38, 38, 0.15) 0%, rgba(190, 18, 60, 0.15) 100%)"
                        ]
                    : difficulty === 'EASY'
                      ? [
                          "linear-gradient(135deg, rgba(59, 130, 246, 0.3) 0%, rgba(79, 70, 229, 0.3) 100%)",
                          "linear-gradient(135deg, rgba(96, 165, 250, 0.4) 0%, rgba(99, 102, 241, 0.4) 100%)",
                          "linear-gradient(135deg, rgba(59, 130, 246, 0.3) 0%, rgba(79, 70, 229, 0.3) 100%)"
                        ]
                      : difficulty === 'MEDIUM'
                      ? [
                          "linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)",
                          "linear-gradient(135deg, rgba(147, 51, 234, 0.3) 0%, rgba(219, 39, 119, 0.3) 100%)",
                          "linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)"
                        ]
                      : difficulty === 'HARD'
                      ? [
                          "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(147, 51, 234, 0.2) 100%)",
                          "linear-gradient(135deg, rgba(167, 139, 250, 0.25) 0%, rgba(124, 58, 237, 0.25) 100%)",
                          "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(147, 51, 234, 0.2) 100%)"
                        ]
                      : [ // EXPERT
                          "linear-gradient(135deg, rgba(107, 114, 128, 0.15) 0%, rgba(75, 85, 99, 0.15) 100%)",
                          "linear-gradient(135deg, rgba(156, 163, 175, 0.2) 0%, rgba(55, 65, 81, 0.2) 100%)",
                          "linear-gradient(135deg, rgba(107, 114, 128, 0.15) 0%, rgba(75, 85, 99, 0.15) 100%)"
                        ]
                }}
                transition={animationsEnabled ? { 
                  duration: difficulty === 'EXPERT' ? 2 : difficulty === 'HARD' ? 2.5 : 3, 
                  repeat: Infinity 
                } : { duration: 0 }}
              />
            )}
            
            {/* Letter Content */}
            <span className="relative z-10 font-extrabold tracking-wide">{letter}</span>
            
            {/* Subtle Inner Glow */}
            <div 
              className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent" 
              style={{ 
                opacity: difficulty === 'EXPERT' ? 0.3 : 
                        difficulty === 'HARD' ? 0.4 : 
                        difficulty === 'MEDIUM' ? 0.6 : 0.7 
              }} 
            />
          </motion.button>
        );
      })}
    </div>
  );
}
