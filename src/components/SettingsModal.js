'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { IoClose } from 'react-icons/io5';

const DIFFICULTIES = {
  EASY: { name: 'Easy', time: 40, description: '40 seconds per round' },
  MEDIUM: { name: 'Medium', time: 30, description: '30 seconds per round' },
  HARD: { name: 'Hard', time: 20, description: '20 seconds per round' },
  EXPERT: { name: 'Expert', time: 15, description: '15 seconds per round' }
};

export default function SettingsModal({ 
  isOpen, 
  onClose, 
  settings, 
  onSettingsChange ,
  resetGame
}) {
  const [tempSettings, setTempSettings] = useState(settings);
 
  // Update tempSettings when settings prop changes (only when modal opens or settings externally change)
  useEffect(() => {
    if (isOpen) {
      setTempSettings(settings);
    }
  }, [settings, isOpen]);

  const handleSettingChange = (key, value) => {
    const newSettings = {
      ...tempSettings,
      [key]: value
    };
    
    setTempSettings(newSettings);
    
    // Only save immediately for non-critical settings
    if (key !== 'difficulty') {
      onSettingsChange(newSettings);
    }
  };

  const handleSave = () => {
    onSettingsChange(tempSettings);
    // Only reset game if difficulty changed
    if (settings.difficulty !== tempSettings.difficulty) {
      resetGame();
    }
    onClose();
  };

  const handleCancel = () => {
    setTempSettings(settings); // Reset to original settings
    onClose();
  };

  const playTestSound = () => {
    // Test click sound
    if (tempSettings.masterVolume > 0 && tempSettings.clickSoundEnabled) {
      const audio = new Audio('/sounds/click.mp3');
      audio.volume = tempSettings.masterVolume / 100;
      audio.play().catch(() => console.log('Could not play test sound'));
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleCancel}
      >
        <motion.div
          className="bg-gradient-to-br from-gray-800/95 to-gray-900/95 backdrop-blur-lg rounded-3xl border border-gray-600/30 w-full max-w-lg max-h-[90vh] overflow-y-auto"
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-600/30">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Game Settings
            </h2>
            <motion.button
              onClick={handleCancel}
              className="p-2 rounded-xl bg-gray-700/50 hover:bg-gray-600/50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <IoClose size={20} className="text-gray-300" />
            </motion.button>
          </div>

          {/* Settings Content */}
          <div className="p-6 space-y-8">
            
            {/* Difficulty Setting */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                🎯 Difficulty Level
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(DIFFICULTIES).map(([key, diff]) => (
                  <motion.button
                    key={key}
                    onClick={() => handleSettingChange('difficulty', key)}
                    className={`p-4 rounded-2xl border-2 transition-all ${
                      tempSettings.difficulty === key
                        ? 'border-blue-400 bg-blue-500/20 text-blue-300'
                        : 'border-gray-600/30 bg-gray-700/30 text-gray-300 hover:border-gray-500/50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="font-medium">{diff.name}</div>
                    <div className="text-sm opacity-70">{diff.description}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Sound Settings */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                🔊 Sound Settings
              </h3>

              {/* Master Volume Toggle */}
              <div className="flex items-center justify-between">
                <label className="text-gray-300 font-medium">Master Volume</label>
                <motion.button
                  onClick={() => handleSettingChange('masterVolume', tempSettings.masterVolume === 0 ? 70 : 0)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    tempSettings.masterVolume > 0 ? 'bg-blue-500' : 'bg-gray-600'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute top-1 w-4 h-4 bg-white rounded-full"
                    animate={{ x: tempSettings.masterVolume > 0 ? 26 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>

              {/* Background Music Toggle */}
              <div className="flex items-center justify-between">
                <label className="text-gray-300 font-medium">Background Music</label>
                <motion.button
                  onClick={() => handleSettingChange('backgroundMusic', !tempSettings.backgroundMusic)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    tempSettings.backgroundMusic ? 'bg-blue-500' : 'bg-gray-600'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute top-1 w-4 h-4 bg-white rounded-full"
                    animate={{ x: tempSettings.backgroundMusic ? 26 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>

              {/* Click Sound Toggle */}
              <div className="flex items-center justify-between">
                <label className="text-gray-300 font-medium">Click Sound</label>
                <div className="flex items-center gap-2">
                  <motion.button
                    onClick={playTestSound}
                    className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-sm hover:bg-blue-500/30 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Test
                  </motion.button>
                  <motion.button
                    onClick={() => handleSettingChange('clickSoundEnabled', !tempSettings.clickSoundEnabled)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      tempSettings.clickSoundEnabled ? 'bg-blue-500' : 'bg-gray-600'
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="absolute top-1 w-4 h-4 bg-white rounded-full"
                      animate={{ x: tempSettings.clickSoundEnabled ? 26 : 2 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </motion.button>
                </div>
              </div>

              {/* Word Completion Sound Toggle */}
              <div className="flex items-center justify-between">
                <label className="text-gray-300 font-medium">Word Completion Sound</label>
                <motion.button
                  onClick={() => handleSettingChange('completionSoundEnabled', !tempSettings.completionSoundEnabled)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    tempSettings.completionSoundEnabled ? 'bg-blue-500' : 'bg-gray-600'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute top-1 w-4 h-4 bg-white rounded-full"
                    animate={{ x: tempSettings.completionSoundEnabled ? 26 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>
            </div>

            {/* Other Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                ⚙️ Other Settings
              </h3>
              
              {/* Animations Toggle */}
              <div className="flex items-center justify-between">
                <label className="text-gray-300 font-medium">Animations</label>
                <motion.button
                  onClick={() => handleSettingChange('animationsEnabled', !tempSettings.animationsEnabled)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    tempSettings.animationsEnabled ? 'bg-blue-500' : 'bg-gray-600'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute top-1 w-4 h-4 bg-white rounded-full"
                    animate={{ x: tempSettings.animationsEnabled ? 26 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>

              {/* Vibration Toggle */}
              <div className="flex items-center justify-between">
                <label className="text-gray-300 font-medium">Vibration (Mobile)</label>
                <motion.button
                  onClick={() => handleSettingChange('vibration', !tempSettings.vibration)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    tempSettings.vibration ? 'bg-blue-500' : 'bg-gray-600'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute top-1 w-4 h-4 bg-white rounded-full"
                    animate={{ x: tempSettings.vibration ? 26 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>

              {/* reset game button */}
              <button className="w-full mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-all transform hover:scale-105 shadow-lg" onClick={() => { resetGame(); onClose(); }}>
                Reset Game
              </button>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex gap-3 p-6 border-t border-gray-600/30">
            <motion.button
              onClick={handleCancel}
              className="flex-1 py-3 px-4 bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 rounded-2xl font-medium transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Cancel
            </motion.button>
            <motion.button
              onClick={handleSave}
              className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-2xl font-medium transition-colors shadow-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Save Settings
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
