'use client';

import { motion } from 'framer-motion';
import { CiSettings } from "react-icons/ci";
export default function WordDisplay({ 
  currentWord, 
  filledSlots, 
  wordComplete, 
  currentWordIndex,
  timeLeft,
  onSettingsClick,
  WORDS,
  animationsEnabled = true
}) {
  return (
    <div className="mb-4 sm:mb-8">
      {/* Modern Header with Glass Effect */}
      <div className="relative mb-4 sm:mb-8 w-full max-w-lg mx-auto">
        {/* Glass Background */}
        <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 shadow-2xl"></div>
        
        <div className="relative flex justify-between items-center p-3 sm:p-6">
          {/* Round Progress with Modern Badge */}
          <motion.div 
            className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-400/30"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm font-medium bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
              Round {currentWordIndex + 1}/{WORDS.length}
            </span>
          </motion.div>
          
          {/* Modern Timer with Circular Background */}
          <motion.div 
            className={`relative flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-full ${
              timeLeft <= 5 
                ? 'bg-gradient-to-br from-red-500/30 to-red-600/30 border-2 border-red-400/50' 
                : 'bg-gradient-to-br from-emerald-500/30 to-teal-500/30 border-2 border-emerald-400/50'
            }`}
            animate={animationsEnabled ? { 
              scale: timeLeft <= 5 ? 1.05 : 1,
              boxShadow: timeLeft <= 5 
                ? "0 0 30px rgba(239, 68, 68, 0.8)"
                : "0 0 20px rgba(16, 185, 129, 0.5)"
            } : {}}
            transition={animationsEnabled ? { 
              duration: 0.8, 
              repeat: timeLeft <= 5 ? Infinity : 0,
              repeatType: "reverse"
            } : {}}
          >
            <span className={`text-lg sm:text-2xl font-bold ${timeLeft <= 5 ? 'text-red-300' : 'text-emerald-300'}`}>
              {timeLeft}
            </span>
          </motion.div>

          {/* Modern Settings Button */}
          <motion.button
            onClick={onSettingsClick}
            className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-gray-700/50 to-gray-800/50 border border-gray-600/30 hover:from-gray-600/50 hover:to-gray-700/50 transition-all duration-300"
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.95 }}
          >
            <CiSettings size={16} className="text-gray-300 sm:w-5 sm:h-5" />
          </motion.button>
        </div>
      </div>

      {/* Modern Word Instruction */}
      <motion.div 
        className="text-center mb-4 sm:mb-6"
        initial={animationsEnabled ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={animationsEnabled ? { delay: 0.3 } : { duration: 0 }}
      >
        <h2 className="text-xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-1 sm:mb-2">
          Find the Letters
        </h2>
        <motion.p 
          className="text-base sm:text-lg text-gray-300 font-medium"
          animate={wordComplete ? { 
            scale: 1.1, 
            color: "rgb(52, 211, 153)" 
          } : {}}
          transition={{ duration: 1 }}
        >
          <span className="text-cyan-300">{currentWord}</span>
        </motion.p>
      </motion.div>
      
      {/* Modern Word Slots */}
      <div className="flex gap-2 sm:gap-4 justify-center flex-wrap">
        {currentWord?.split('').map((letter, index) => (
          <motion.div
            key={`${currentWordIndex}-${index}`}
            className={`relative w-14 h-14 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-lg sm:text-2xl font-bold overflow-hidden ${
              filledSlots[index] 
                ? 'bg-gradient-to-br from-emerald-500/30 to-teal-500/30 border-2 border-emerald-400/50 shadow-lg shadow-emerald-500/20' 
                : 'bg-gradient-to-br from-gray-700/50 to-gray-800/50 border-2 border-gray-600/30'
            }`}
            initial={{ scale: 0, rotateY: 180, y: 50 }}
            animate={{ 
              scale: wordComplete && filledSlots[index] ? 1.1 : 1, 
              rotateY: 0,
              y: wordComplete && filledSlots[index] ? -15 : 0,
              boxShadow: wordComplete && filledSlots[index] 
                ? "0 10px 40px rgba(16, 185, 129, 0.6)"
                : "0 0 0px rgba(16, 185, 129, 0.3)"
            }}
            transition={{ 
              delay: index * 0.15,
              duration: wordComplete ? 0.8 : 0.6,
              repeat: wordComplete && filledSlots[index] ? 2 : 0,
              repeatType: "reverse",
              ease: "easeOut"
            }}
          >
            {/* Animated Background Particle Effect for Filled Slots */}
            {filledSlots[index] && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-teal-400/20"
                animate={{
                  background: [
                    "linear-gradient(135deg, rgba(52, 211, 153, 0.2) 0%, rgba(20, 184, 166, 0.2) 100%)",
                    "linear-gradient(135deg, rgba(16, 185, 129, 0.3) 0%, rgba(6, 182, 212, 0.3) 100%)",
                    "linear-gradient(135deg, rgba(52, 211, 153, 0.2) 0%, rgba(20, 184, 166, 0.2) 100%)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
            
            {/* Letter Content */}
            <div className="relative z-10">
              {filledSlots[index] && (
                <motion.span
                  initial={{ scale: 0, rotateY: 180 }}
                  animate={{ scale: 1, rotateY: 0 }}
                  className="text-emerald-200 font-bold tracking-wide"
                >
                  {filledSlots[index]}
                </motion.span>
              )}
              {!filledSlots[index] && (
                <motion.span 
                  className="text-gray-500 opacity-40 font-medium"
                  animate={{ 
                    opacity: 0.6
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    repeatType: "reverse",
                    delay: index * 0.2
                  }}
                >
                  {letter}
                </motion.span>
              )}
            </div>

            {/* Subtle Glow Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-50" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
