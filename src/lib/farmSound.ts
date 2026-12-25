let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) ctx = new Ctx();
  }
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function beep(
  freq: number,
  dur: number,
  type: OscillatorType,
  vol: number,
  delay = 0,
  freqEnd?: number
) {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (freqEnd) {
    osc.frequency.exponentialRampToValueAtTime(freqEnd, now + dur);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

export const farmSfx = {
  plant() {
    beep(280, 0.09, 'sine', 0.07, 0, 420);
  },
  water() {
    beep(540, 0.08, 'sine', 0.055, 0, 760);
    beep(680, 0.1, 'sine', 0.045, 0.06, 920);
  },
  harvest() {
    beep(523.25, 0.1, 'triangle', 0.08, 0);
    beep(659.25, 0.12, 'triangle', 0.08, 0.06);
    beep(783.99, 0.16, 'triangle', 0.07, 0.12);
  },
  cookStart() {
    beep(392, 0.1, 'triangle', 0.065, 0, 500);
  },
  cookDone() {
    beep(880, 0.14, 'triangle', 0.08, 0);
    beep(1174.66, 0.24, 'triangle', 0.075, 0.09);
  },
  coin() {
    beep(987.77, 0.08, 'sine', 0.075, 0);
    beep(1318.51, 0.2, 'sine', 0.08, 0.065);
  },
  buy() {
    beep(587.33, 0.09, 'triangle', 0.07, 0);
    beep(783.99, 0.14, 'triangle', 0.07, 0.05);
  },
  levelUp() {
    beep(523.25, 0.14, 'triangle', 0.085, 0);
    beep(659.25, 0.14, 'triangle', 0.085, 0.09);
    beep(783.99, 0.16, 'triangle', 0.085, 0.18);
    beep(1046.5, 0.34, 'triangle', 0.09, 0.27);
  },
  error() {
    beep(240, 0.11, 'sine', 0.05, 0, 190);
  },
};
