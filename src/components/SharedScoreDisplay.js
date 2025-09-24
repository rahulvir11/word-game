'use client';

import { motion } from 'framer-motion';

export default function SharedScoreDisplay({ sharedScoreInfo, currentScore }) {
  if (!sharedScoreInfo) return null;

  return (
    <motion.div
      className="mb-6 p-4 bg-blue-600 rounded-lg text-center"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="text-lg font-bold">
        {sharedScoreInfo.name} scored {sharedScoreInfo.score} points!
      </div>
      <div className="text-sm opacity-90">
        Words: {sharedScoreInfo.words.join(', ')}
      </div>
      {currentScore > 0 && (
        <div className="mt-2 text-sm">
          {currentScore > sharedScoreInfo.score ? "🎉 You Won!" : 
           currentScore === sharedScoreInfo.score ? "🤝 It's a Tie!" : 
           "😅 You Lost!"}
        </div>
      )}
    </motion.div>
  );
}
