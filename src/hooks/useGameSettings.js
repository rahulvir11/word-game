'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';

const DEFAULT_SETTINGS = {
  difficulty: 'MEDIUM',
  masterVolume: 70,
  backgroundMusic: true,
  clickSoundEnabled: true,
  completionSoundEnabled: true,
  animationsEnabled: true,
  vibration: true
};

export function useGameSettings() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Load settings from localStorage on client
  useEffect(() => {
    if (!isClient) return;
    
    try {
      const savedSettings = localStorage.getItem('wordGameSettings');
      if (savedSettings && savedSettings !== 'undefined' && savedSettings !== 'null') {
        const parsed = JSON.parse(savedSettings);
        // Validate that parsed result is an object
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          setSettings(prev => ({ ...prev, ...parsed }));
        }
      }
    } catch (error) {
      console.error('Error loading settings:', error);
      // Clear corrupted data
      localStorage.removeItem('wordGameSettings');
    }
  }, [isClient]);

  // Save settings to localStorage
  const updateSettings = useCallback((newSettings) => {
    setSettings(newSettings);
    if (isClient) {
      try {
        localStorage.setItem('wordGameSettings', JSON.stringify(newSettings));
      } catch (error) {
        console.error('Error saving settings:', error);
      }
    }
  }, [isClient]);

  // Get difficulty time
  const getDifficultyTime = useCallback(() => {
    const difficulties = {
      EASY: 40,
      MEDIUM: 30,
      HARD: 20,
      EXPERT: 15
    };
    return difficulties[settings.difficulty] || 30;
  }, [settings.difficulty]);

  // Play sound with volume settings
  const playSound = useCallback((soundType, audioFile) => {
    if (!isClient || settings.masterVolume === 0) return;

    // Check if specific sound type is enabled
    if (soundType === 'click' && !settings.clickSoundEnabled) return;
    if (soundType === 'completion' && !settings.completionSoundEnabled) return;
    if (soundType === 'background' && !settings.backgroundMusic) return;

    try {
      const audio = new Audio(audioFile);
      const volume = settings.masterVolume / 100;

      if (soundType === 'background') {
        audio.loop = true;
      }

      audio.volume = Math.min(1, Math.max(0, volume));
      audio.play().catch(() => console.log(`Could not play ${soundType} sound`));
      
      return audio;
    } catch (error) {
      console.error(`Error playing ${soundType} sound:`, error);
    }
  }, [settings, isClient]);

  // Vibrate device (mobile)
  const vibrate = useCallback((pattern = 100) => {
    if (!isClient || !settings.vibration || !navigator.vibrate) return;
    
    try {
      navigator.vibrate(pattern);
    } catch (error) {
      console.error('Vibration not supported:', error);
    }
  }, [settings.vibration, isClient]);

  // Memoize settings to prevent unnecessary re-renders
  const memoizedSettings = useMemo(() => settings, [
    settings.difficulty,
    settings.masterVolume,
    settings.backgroundMusic,
    settings.clickSoundEnabled,
    settings.completionSoundEnabled,
    settings.animationsEnabled,
    settings.vibration
  ]);

  return {
    settings: memoizedSettings,
    updateSettings,
    getDifficultyTime,
    playSound,
    vibrate,
    isClient
  };
}
