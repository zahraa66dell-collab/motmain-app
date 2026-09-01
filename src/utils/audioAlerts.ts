// Web Audio API and Audio Utilities for Motmaen App

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Plays a gentle, peaceful wooden chime for step transitions
 */
export function playStepChime(type: 'bell' | 'wood' | 'chime' = 'chime') {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (type === 'wood') {
      // Warm resonant woodblock tap
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(480, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.12);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.13);
    } else if (type === 'bell') {
      // Soft brass singing bowl chime (Khushu' tone)
      const fundamental = 392.0; // G4
      const freqs = [fundamental, fundamental * 1.5, fundamental * 2.76];
      const gains = [0.25, 0.12, 0.05];

      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(gains[idx], now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 2.3);
      });
    } else {
      // Soft gentle two-tone chime (F#5 -> A#5)
      [739.99, 932.33].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.15);

        gain.gain.setValueAtTime(0.18, now + i * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.15 + 1.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + i * 0.15);
        osc.stop(now + i * 0.15 + 1.3);
      });
    }
  } catch (e) {
    console.warn('Audio playback error:', e);
  }
}

/**
 * Triggers subtle vibration for mobile users
 */
export function triggerHaptic(type: 'light' | 'medium' | 'heavy' = 'light') {
  if (typeof window !== 'undefined' && 'vibrate' in navigator) {
    try {
      if (type === 'light') navigator.vibrate(30);
      else if (type === 'medium') navigator.vibrate([40, 60, 40]);
      else navigator.vibrate([70, 80, 100]);
    } catch {
      // Ignore vibration unsupported error
    }
  }
}

/**
 * Plays an Islamic Adhan Takbirat melody / sound
 */
let currentAdhanAudio: HTMLAudioElement | null = null;

export function playAdhanSound(audioType: string = 'makkah'): Promise<void> {
  stopAdhanSound();

  return new Promise((resolve) => {
    // If silent
    if (audioType === 'silent') {
      resolve();
      return;
    }

    if (audioType === 'gentle_chime') {
      playStepChime('bell');
      setTimeout(() => playStepChime('chime'), 1500);
      resolve();
      return;
    }

    // High quality public domain / creative commons Adhan recordings
    const audioUrls: Record<string, string> = {
      makkah: 'https://cdn.aladhan.com/audio/adhans/makkah.mp3',
      madinah: 'https://cdn.aladhan.com/audio/adhans/madina.mp3',
      quds: 'https://cdn.aladhan.com/audio/adhans/alquds.mp3',
      abdulbasit: 'https://cdn.aladhan.com/audio/adhans/abdulbasit.mp3'
    };

    const targetUrl = audioUrls[audioType] || audioUrls.makkah;

    try {
      const audio = new Audio(targetUrl);
      audio.crossOrigin = 'anonymous';
      audio.volume = 0.85;
      currentAdhanAudio = audio;

      audio.play().then(() => {
        audio.onended = () => {
          currentAdhanAudio = null;
          resolve();
        };
      }).catch(() => {
        // Fallback to synthetic peaceful bell tone if network restricts audio loading
        playSyntheticAdhanMelody();
        resolve();
      });
    } catch {
      playSyntheticAdhanMelody();
      resolve();
    }
  });
}

export function stopAdhanSound() {
  if (currentAdhanAudio) {
    try {
      currentAdhanAudio.pause();
      currentAdhanAudio.currentTime = 0;
    } catch {
      // ignore
    }
    currentAdhanAudio = null;
  }
}

export function isAdhanPlaying(): boolean {
  return currentAdhanAudio !== null && !currentAdhanAudio.paused;
}

/**
 * Harmonic synthetic melodic call for offline or blocked environments
 */
function playSyntheticAdhanMelody() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [
    { f: 293.66, d: 0.8 }, // D4
    { f: 349.23, d: 0.8 }, // F4
    { f: 440.00, d: 1.4 }, // A4
    { f: 392.00, d: 1.0 }, // G4
    { f: 349.23, d: 1.8 }  // F4
  ];

  let timeOffset = 0;
  notes.forEach(note => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime + timeOffset;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(note.f, now);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + note.d);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + note.d + 0.1);

    timeOffset += note.d * 0.9;
  });
}

/**
 * Request Notification Permissions
 */
export async function requestNotificationPermission(): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
}

export function sendPrayerNotification(prayerName: string, message: string = 'حان الآن وقت الأذان والصلاة') {
  if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(`🕌 تطبيق مطمئن: ${prayerName}`, {
        body: message,
        icon: '/icon.png',
        tag: `prayer-${prayerName}`
      });
    } catch (e) {
      console.warn('Could not show notification:', e);
    }
  }
}
