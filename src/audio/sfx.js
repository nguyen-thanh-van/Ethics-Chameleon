// Synthesised sound effects (Web Audio, no audio files).
export function createSfx() {
  let ctx = null;

  // Browsers only allow audio after a user gesture, so call this from a click.
  function unlock() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { /* play silently */ }
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
  }

  function voice(type) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.connect(gain).connect(ctx.destination);
    return { osc, gain: gain.gain };
  }

  function miss() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const { osc, gain } = voice("sine");
    osc.frequency.value = 180;
    gain.setValueAtTime(0.12, t);
    gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.start();
    osc.stop(t + 0.08);
  }

  function whistle() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const { osc, gain } = voice("sine");
    osc.frequency.setValueAtTime(900, t);
    osc.frequency.exponentialRampToValueAtTime(1700, t + 0.18);
    osc.frequency.exponentialRampToValueAtTime(1200, t + 0.36);
    gain.setValueAtTime(0.0001, t);
    gain.exponentialRampToValueAtTime(0.25, t + 0.05);
    gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    osc.start(t);
    osc.stop(t + 0.42);
  }

  function caught() {
    if (!ctx) return;
    [523, 659, 784].forEach((freq, i) => {
      const t = ctx.currentTime + i * 0.08;
      const { osc, gain } = voice("triangle");
      osc.frequency.value = freq;
      gain.setValueAtTime(0.0001, t);
      gain.exponentialRampToValueAtTime(0.22, t + 0.02);
      gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  return { unlock, miss, whistle, caught };
}
