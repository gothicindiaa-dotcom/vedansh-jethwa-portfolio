type SoundName = 'tick' | 'select' | 'toggle-on' | 'toggle-off' | 'open' | 'close';

let ctx: AudioContext | null = null;
let soundEnabled = true;

type WindowWithWebkitAudio = Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext };

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const ctor = window.AudioContext ?? (window as WindowWithWebkitAudio).webkitAudioContext;
  if (!ctor) return null;
  if (!ctx) ctx = new ctor();
  return ctx;
}

export function unlockAudio(): boolean {
  const context = getCtx();
  if (!context) return false;
  if (context.state === 'suspended') {
    try {
      void context.resume().catch(() => undefined);
    } catch {
      return false;
    }
  }
  return context.state !== 'closed';
}

export function setSoundEnabled(enabled: boolean) {
  soundEnabled = enabled;
}

function tone(frequency: number, startOffset: number, duration: number, type: OscillatorType = 'sine', volume = 0.15) {
  let context: AudioContext | null = null;
  try {
    context = getCtx();
  } catch {
    return;
  }
  if (!context || context.state !== 'running') return;
  try {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = type;
    osc.frequency.value = frequency;
    const start = context.currentTime + startOffset;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start(start);
    osc.stop(start + duration + 0.03);
  } catch {
    // Audio unavailable (blocked or missing device) — stay silent.
  }
}

export function playSound(name: SoundName) {
  if (!soundEnabled) return;
  try {
    const context = getCtx();
    if (!context || context.state !== 'running') return;
  } catch {
    return;
  }
  switch (name) {
    case 'tick': tone(880, 0, 0.04); break;
    case 'select': tone(660, 0, 0.06); tone(990, 0.06, 0.07); break;
    case 'toggle-on': tone(520, 0, 0.05); tone(780, 0.05, 0.07); break;
    case 'toggle-off': tone(780, 0, 0.05); tone(520, 0.05, 0.07); break;
    case 'open': tone(440, 0, 0.06); tone(660, 0.06, 0.08); break;
    case 'close': tone(660, 0, 0.06); tone(440, 0.06, 0.08); break;
  }
}

let musicAudio: HTMLAudioElement | null = null;
let musicFileBroken = false;
let padMaster: GainNode | null = null;
let padNodes: OscillatorNode[] = [];
let padStopTimer: number | null = null;
let musicWanted = false;
let currentVolume = 0.25;

const padTargetGain = () => Math.min(0.24 * currentVolume, 0.12);

function startPad() {
  let context: AudioContext | null = null;
  try {
    context = getCtx();
  } catch {
    return;
  }
  if (!context || padMaster) return;
  if (context.state === 'suspended') void context.resume().catch(() => undefined);
  const now = context.currentTime;
  const master = context.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(Math.max(padTargetGain(), 0.0001), now + 2);
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 800;
  filter.Q.value = 0.7;
  const lfo = context.createOscillator();
  const lfoGain = context.createGain();
  lfo.frequency.value = 0.1;
  lfoGain.gain.value = 180;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  const oscillators = [110, 164.81, 277.18].map((frequency, index) => {
    const osc = context.createOscillator();
    osc.type = index === 2 ? 'triangle' : 'sine';
    osc.frequency.value = frequency;
    const gain = context.createGain();
    gain.gain.value = 0.33;
    osc.connect(gain);
    gain.connect(filter);
    osc.start(now);
    return osc;
  });
  lfo.start(now);
  filter.connect(master);
  master.connect(context.destination);
  padMaster = master;
  padNodes = [...oscillators, lfo];
}

function stopPad(fadeSeconds = 2) {
  const context = ctx;
  const master = padMaster;
  if (!context || !master) return;
  const now = context.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
  master.gain.exponentialRampToValueAtTime(0.0001, now + fadeSeconds);
  padMaster = null;
  const nodes = padNodes;
  padNodes = [];
  if (padStopTimer) window.clearTimeout(padStopTimer);
  padStopTimer = window.setTimeout(() => {
    nodes.forEach((node) => { try { node.stop(); } catch { /* already stopped */ } });
    try { master.disconnect(); } catch { /* already disconnected */ }
  }, fadeSeconds * 1000 + 100);
}

export function startMusic(volume: number) {
  setMusicVolume(volume);
  musicWanted = true;
  try {
    if (!musicFileBroken) {
      if (!musicAudio) {
        musicAudio = new Audio('/audio/bgm.mp3');
        musicAudio.loop = true;
        musicAudio.addEventListener('error', () => {
          musicFileBroken = true;
          musicAudio = null;
          if (musicWanted) startPad();
        });
      }
      musicAudio.volume = currentVolume;
      void musicAudio.play().catch(() => undefined);
      return;
    }
    startPad();
  } catch {
    musicFileBroken = true;
    musicAudio = null;
  }
}

export function stopMusic() {
  musicWanted = false;
  if (musicAudio) {
    const audio = musicAudio;
    musicAudio = null;
    const fade = window.setInterval(() => {
      audio.volume = Math.max(0, audio.volume - 0.06);
      if (audio.volume <= 0.06) {
        window.clearInterval(fade);
        audio.pause();
      }
    }, 100);
  }
  stopPad();
}

export function pauseMusic() {
  if (musicAudio) musicAudio.pause();
  stopPad(0.3);
}

export function setMusicVolume(volume: number) {
  currentVolume = volume;
  if (musicAudio) musicAudio.volume = volume;
  try {
    if (padMaster && ctx) {
      const now = ctx.currentTime;
      padMaster.gain.cancelScheduledValues(now);
      padMaster.gain.setValueAtTime(Math.max(padMaster.gain.value, 0.0001), now);
      padMaster.gain.exponentialRampToValueAtTime(Math.max(padTargetGain(), 0.0001), now + 0.3);
    }
  } catch {
    // Audio unavailable — ignore volume changes.
  }
}
