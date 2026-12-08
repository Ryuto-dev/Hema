// Sensory confirmation for a dispatched donation request: a short synthetic
// chime (Web Audio API, no audio assets) plus a 15 ms haptic pulse on phones.
// Everything fails silently — audio permissions, autoplay policies, and
// missing vibrate support must never turn a successful action into an error.
export function playSuccessChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5 note
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12); // A5 note

    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);

    // Browsers cap live AudioContexts per tab: release this one as soon as
    // the chime ends, or a few requests can exhaust the pool.
    osc.onended = () => ctx.close().catch(() => { /* already closed */ });

    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {
    // AudioContext blocked or not supported
  }

  // Trigger brief 15ms mobile haptic feedback if supported
  if (typeof navigator !== "undefined" && navigator.vibrate) {
    try {
      navigator.vibrate(15);
    } catch {
      // vibrate refused (e.g. requires user gesture on this browser)
    }
  }
}
