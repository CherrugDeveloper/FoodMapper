import { useState, useCallback, useRef, useEffect } from 'react';
import type { AudioConfig } from '../types/workoutSession';

const DEFAULT_BPM = 80;
const DEFAULT_VOLUME = 50;
const DEFAULT_SOUND_ENABLED = {
  beat: true,
  repComplete: true,
  setComplete: true,
  restEnd: true,
  start: true,
};

export function useAudioController(initialConfig?: Partial<AudioConfig> & { bpm?: number; volume?: number }) {
  const [config, setConfig] = useState<AudioConfig>({
    bpm: initialConfig?.bpm ?? DEFAULT_BPM,
    volume: initialConfig?.volume ?? DEFAULT_VOLUME,
    enabled: true,
    sounds: {
      beat: initialConfig?.sounds?.beat ?? DEFAULT_SOUND_ENABLED.beat,
      repComplete: initialConfig?.sounds?.repComplete ?? DEFAULT_SOUND_ENABLED.repComplete,
      setComplete: initialConfig?.sounds?.setComplete ?? DEFAULT_SOUND_ENABLED.setComplete,
      restEnd: initialConfig?.sounds?.restEnd ?? DEFAULT_SOUND_ENABLED.restEnd,
      start: initialConfig?.sounds?.start ?? DEFAULT_SOUND_ENABLED.start,
    },
  });

  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const beatTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isAudioInitializedRef = useRef(false);

  // Inizializza AudioContext
  const initAudio = useCallback(() => {
    if (!window.AudioContext && !(window as unknown as { AudioContext?: typeof AudioContext }).AudioContext) {
      console.warn('Web Audio API non supportato');
      return false;
    }

    try {
      if (!isAudioInitializedRef.current) {
        const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        audioContextRef.current = new AudioContext();
        
        gainNodeRef.current = audioContextRef.current.createGain();
        gainNodeRef.current.gain.value = config.volume / 100;
        
        oscillatorRef.current = audioContextRef.current.createOscillator();
        oscillatorRef.current.type = 'sine';
        oscillatorRef.current.frequency.value = 440; // A4 note
        
        oscillatorRef.current.connect(gainNodeRef.current);
        gainNodeRef.current.connect(audioContextRef.current.destination);
        
        isAudioInitializedRef.current = true;
      }
      return true;
    } catch (error) {
      console.error('Errore inizializzazione Audio:', error);
      return false;
    }
  }, [config.volume]);

  // Pulizia AudioContext
  const cleanupAudio = useCallback(() => {
    if (beatTimeoutRef.current) {
      clearTimeout(beatTimeoutRef.current);
      beatTimeoutRef.current = null;
    }
    
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current.disconnect();
    }
    
    if (gainNodeRef.current) {
      gainNodeRef.current.disconnect();
    }
    
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
    }
    
    isAudioInitializedRef.current = false;
  }, []);

  // Genera un beep con durata specifica
  const playBeep = useCallback((frequency: number = 440, duration: number = 100) => {
    if (!config.enabled || !audioContextRef.current || !gainNodeRef.current || !oscillatorRef.current) {
      return;
    }

    try {
      oscillatorRef.current.frequency.value = frequency;
      oscillatorRef.current.start();
      
      gainNodeRef.current.gain.setValueAtTime(config.volume / 100, audioContextRef.current.currentTime);
      gainNodeRef.current.gain.exponentialRampToValueAtTime(0.001, audioContextRef.current.currentTime + duration / 1000);
      
      oscillatorRef.current.stop(audioContextRef.current.currentTime + duration / 1000);
    } catch (error) {
      console.error('Errore playing beep:', error);
    }
  }, [config.enabled, config.volume]);

  // Play beat ciclico sincronizzato al BPM
  const startBeat = useCallback(() => {
    if (!config.enabled || !config.sounds.beat) return;

    const intervalMs = 60000 / config.bpm;
    
    const playBeat = () => {
      if (!config.enabled || !config.sounds.beat) return;
      playBeep(880, 50); // Beep più alto per il beat
      
      if (config.enabled && config.sounds.beat) {
        beatTimeoutRef.current = setTimeout(playBeat, intervalMs);
      }
    };
    
    beatTimeoutRef.current = setTimeout(playBeat, intervalMs);
  }, [config.enabled, config.sounds.beat, config.bpm, playBeep]);

  // Ferma il beat
  const stopBeat = useCallback(() => {
    if (beatTimeoutRef.current) {
      clearTimeout(beatTimeoutRef.current);
      beatTimeoutRef.current = null;
    }
  }, []);

  // Suoni specifici
  const playStartSound = useCallback(() => {
    if (!config.enabled || !config.sounds.start) return;
    playBeep(523.25, 150); // C5 note
  }, [config.enabled, config.sounds.start, playBeep]);

  const playRepCompleteSound = useCallback(() => {
    if (!config.enabled || !config.sounds.repComplete) return;
    playBeep(659.25, 100); // E5 note
  }, [config.enabled, config.sounds.repComplete, playBeep]);

  const playSetCompleteSound = useCallback(() => {
    if (!config.enabled || !config.sounds.setComplete) return;
    playBeep(783.99, 200); // G5 note
  }, [config.enabled, config.sounds.setComplete, playBeep]);

  const playRestEndSound = useCallback(() => {
    if (!config.enabled || !config.sounds.restEnd) return;
    playBeep(1046.5, 300); // C6 note
  }, [config.enabled, config.sounds.restEnd, playBeep]);

  // Audio lifecycle
  useEffect(() => {
    if (config.enabled) {
      initAudio();
    }
    return () => cleanupAudio();
  }, [config.enabled, initAudio, cleanupAudio]);

  // Controlli di configurazione
  const toggleAudio = useCallback(() => {
    setConfig(prev => ({ ...prev, enabled: !prev.enabled }));
  }, []);

  const setVolume = useCallback((volume: number) => {
    setConfig(prev => ({ ...prev, volume }));
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = volume / 100;
    }
  }, []);

  const setBpm = useCallback((bpm: number) => {
    setConfig(prev => ({ ...prev, bpm }));
  }, []);

  const setSoundEnabled = useCallback((sound: keyof typeof config.sounds, enabled: boolean) => {
    setConfig(prev => ({
      ...prev,
      sounds: {
        ...prev.sounds,
        [sound]: enabled,
      },
    }));
  }, []);

  // Ritorno hook
  return {
    config,
    initAudio,
    cleanupAudio,
    startBeat,
    stopBeat,
    playStartSound,
    playRepCompleteSound,
    playSetCompleteSound,
    playRestEndSound,
    toggleAudio,
    setVolume,
    setBpm,
    setSoundEnabled,
  };
}