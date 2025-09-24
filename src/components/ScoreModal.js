'use client';

import { motion, AnimatePresence } from 'framer-motion';

export default function ScoreModal({ isOpen, score, onClose, onPlayAgain, onShare, animationsEnabled = true, isSharedGame = false }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50"
          initial={animationsEnabled ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={animationsEnabled ? { opacity: 0 } : { opacity: 1 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-3xl p-8 max-w-md w-full mx-4 text-center shadow-2xl"
            initial={animationsEnabled ? { scale: 0, opacity: 0, y: 50 } : { scale: 1, opacity: 1, y: 0 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={animationsEnabled ? { scale: 0.8, opacity: 0, y: -30 } : { scale: 1, opacity: 1, y: 0 }}
            transition={animationsEnabled ? { 
              type: "spring", 
              damping: 20, 
              stiffness: 300,
              bounce: 0.4
            } : { duration: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Celebration Header */}
            <motion.div
              className="text-4xl mb-6"
              animate={animationsEnabled ? { 
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              } : {}}
              transition={animationsEnabled ? { 
                duration: 2, 
                repeat: 3,
                ease: "easeInOut"
              } : { duration: 0 }}
            >
              🎉 Game Over 🎉
            </motion.div>

            {/* Score Display */}
            <motion.div className="mb-6">
              <motion.div
                className="text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2"
                initial={animationsEnabled ? { scale: 0, rotate: -180 } : { scale: 1, rotate: 0 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={animationsEnabled ? { 
                  delay: 0.2, 
                  type: "spring", 
                  damping: 12,
                  stiffness: 200
                } : { duration: 0 }}
              >
                {score}
              </motion.div>
              <motion.div
                className="text-lg text-gray-300"
                initial={animationsEnabled ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={animationsEnabled ? { 
                  delay: 0.4,
                  type: "spring",
                  stiffness: 100
                } : { duration: 0 }}
              >
                Points Earned
              </motion.div>
            </motion.div>

            {/* Performance Message */}
            <motion.div
              className="text-xl mb-8 text-gray-300"
              initial={animationsEnabled ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={animationsEnabled ? { 
                delay: 0.6,
                type: "spring",
                damping: 15
              } : { duration: 0 }}
            >
              {score >= 600 ? "🏆 Excellent!" : 
               score >= 400 ? "⭐ Great job!" : 
               score >= 200 ? "👍 Good work!" : 
               "💪 Keep practicing!"}
            </motion.div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <motion.button
                onClick={onPlayAgain}
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg"
                whileHover={animationsEnabled ? { 
                  scale: 1.05,
                  boxShadow: "0 10px 25px rgba(59, 130, 246, 0.4)",
                  y: -2
                } : {}}
                whileTap={animationsEnabled ? { scale: 0.98 } : {}}
                initial={animationsEnabled ? { opacity: 0, x: -30, rotate: -5 } : { opacity: 1, x: 0, rotate: 0 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={animationsEnabled ? { 
                  delay: 0.8,
                  type: "spring",
                  stiffness: 200
                } : { duration: 0 }}
              >
                🎮 {isSharedGame ? 'New Game' : 'Play Again'}
              </motion.button>

              <motion.button
                onClick={onShare}
                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg"
                whileHover={animationsEnabled ? { 
                  scale: 1.05,
                  boxShadow: "0 10px 25px rgba(34, 197, 94, 0.4)",
                  y: -2
                } : {}}
                whileTap={animationsEnabled ? { scale: 0.98 } : {}}
                initial={animationsEnabled ? { opacity: 0, x: 30, rotate: 5 } : { opacity: 1, x: 0, rotate: 0 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={animationsEnabled ? { 
                  delay: 0.9,
                  type: "spring",
                  stiffness: 200
                } : { duration: 0 }}
              >
                🔗 Share Score
              </motion.button>
            </div>

            {/* Close Button */}
            <motion.button
              onClick={onClose}
              className="text-gray-400 hover:text-white text-2xl transition-colors"
              whileHover={animationsEnabled ? { 
                scale: 1.1, 
                rotate: 90,
                color: "#ff6b6b"
              } : {}}
              whileTap={animationsEnabled ? { scale: 0.9 } : {}}
              initial={animationsEnabled ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={animationsEnabled ? { 
                delay: 1.0,
                type: "spring",
                damping: 10
              } : { duration: 0 }}
            >
              ✕
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
