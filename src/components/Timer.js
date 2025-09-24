'use client';

import { motion } from 'framer-motion';

export default function Timer({ timeLeft, animationsEnabled = true }) {
  return (
    <motion.div 
      className={`text-2xl sm:text-3xl font-bold mb-4 sm:mb-8 ${timeLeft <= 5 ? 'text-red-400' : 'text-white'}`}
      animate={animationsEnabled ? { 
        scale: timeLeft <= 5 ? [1, 1.15, 1] : 1,
        textShadow: timeLeft <= 5 ? [
          "0 0 0px #ff0000",
          "0 0 15px #ff4444", 
          "0 0 0px #ff0000"
        ] : "0 0 0px #000000"
      } : {}}
      transition={animationsEnabled ? { 
        duration: 0.6, 
        repeat: timeLeft <= 5 ? Infinity : 0,
        ease: "easeInOut"
      } : { duration: 0 }}
    >
      {timeLeft}
    </motion.div>
  );
}
