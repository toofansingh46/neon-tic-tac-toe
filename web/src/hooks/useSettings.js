import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "neon-ttt-settings";

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        soundEnabled: parsed.soundEnabled ?? true,
        vibrationEnabled: parsed.vibrationEnabled ?? true,
      };
    }
  } catch {
    // Corrupted or inaccessible storage (e.g. private browsing) - fall back to defaults.
  }
  return { soundEnabled: true, vibrationEnabled: true };
}

export function useSettings() {
  const [settings, setSettings] = useState(loadSettings);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore write errors - preference just won't persist this session.
    }
  }, [settings]);

  const toggleSound = useCallback(() => {
    setSettings((s) => ({ ...s, soundEnabled: !s.soundEnabled }));
  }, []);

  const toggleVibration = useCallback(() => {
    setSettings((s) => ({ ...s, vibrationEnabled: !s.vibrationEnabled }));
  }, []);

  return { ...settings, toggleSound, toggleVibration };
}