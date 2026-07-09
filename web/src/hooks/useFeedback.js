import { useCallback } from "react";
import { playTapSound, playWinSound, playDrawSound, vibrate } from "../audio.js";

export function useFeedback(soundEnabled, vibrationEnabled) {
  const tap = useCallback(
    (symbol) => {
      if (soundEnabled) playTapSound(symbol);
      if (vibrationEnabled) vibrate(15);
    },
    [soundEnabled, vibrationEnabled]
  );

  const win = useCallback(() => {
    if (soundEnabled) playWinSound();
    if (vibrationEnabled) vibrate([20, 40, 20]);
  }, [soundEnabled, vibrationEnabled]);

  const draw = useCallback(() => {
    if (soundEnabled) playDrawSound();
    if (vibrationEnabled) vibrate(30);
  }, [soundEnabled, vibrationEnabled]);

  return { tap, win, draw };
}