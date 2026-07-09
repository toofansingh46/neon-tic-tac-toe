let audioCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  // Browsers suspend the context until a user gesture resumes it -
  // calling this from a click handler (tap, button press) satisfies that.
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

// Plays a single soft sine-wave tone with a gentle attack/fade, closer to
// a small meditation bell than a sharp UI click.
function playTone({ frequency, duration = 0.35, delay = 0, volume = 0.15 }) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const startTime = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startTime);

  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.02); // soft attack
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration); // gentle fade

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
}

export function playTapSound(symbol) {
  // Two calm, low notes a step apart - one for X, one for O.
  playTone({ frequency: symbol === "X" ? 329.63 : 293.66, duration: 0.3, volume: 0.12 });
}

export function playWinSound() {
  // Soft ascending two-note chime.
  playTone({ frequency: 392.0, duration: 0.4, delay: 0, volume: 0.14 });
  playTone({ frequency: 523.25, duration: 0.6, delay: 0.15, volume: 0.14 });
}

export function playDrawSound() {
  playTone({ frequency: 246.94, duration: 0.5, volume: 0.12 });
}

export function vibrate(pattern = 15) {
  if (typeof navigator !== "undefined" && navigator.vibrate) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Some browsers throw if called outside a direct user gesture - safe to ignore.
    }
  }
}