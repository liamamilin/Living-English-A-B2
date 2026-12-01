/* ==========================================================================
   零依赖音效与英语朗读引擎（Web Audio API + Web Speech API）
   ========================================================================== */

window.BookAudio = (function () {
  const SLOW_KEY = 'living_english_speech_slow_v1';
  let soundEnabled = true;
  let slowMode = false;
  try {
    slowMode = localStorage.getItem(SLOW_KEY) === '1';
  } catch (_) {}
  let audioCtx = null;
  let cachedVoice = null;

  function pickEnglishVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    if (!voices || !voices.length) return null;
    if (cachedVoice) return cachedVoice;

    const preferredNames = ['Samantha', 'Google US English', 'Alex', 'Karen', 'Daniel'];
    for (let i = 0; i < preferredNames.length; i++) {
      const hit = voices.find((v) => v.name && v.name.indexOf(preferredNames[i]) !== -1);
      if (hit) {
        cachedVoice = hit;
        return hit;
      }
    }
    cachedVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase() === 'en-us') ||
      voices.find((v) => v.lang && v.lang.toLowerCase().indexOf('en') === 0) ||
      null;
    return cachedVoice;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = function () {
      cachedVoice = null;
      pickEnglishVoice();
    };
  }

  function ensureCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.12, delay = 0) {
    if (!soundEnabled) return;
    const ctx = ensureCtx();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

    gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.02);
  }

  function play(effect) {
    if (!soundEnabled) return;
    switch (effect) {
      case 'click':
        playTone(520, 0.06, 'triangle', 0.08);
        break;
      case 'heartbeat':
        playTone(130, 0.12, 'sine', 0.16, 0);
        playTone(165, 0.14, 'sine', 0.14, 0.14);
        break;
      case 'alarm':
        playTone(220, 0.14, 'sawtooth', 0.11, 0);
        playTone(170, 0.18, 'sawtooth', 0.11, 0.16);
        break;
      case 'crush':
        playTone(190, 0.08, 'square', 0.08, 0);
        playTone(110, 0.14, 'sawtooth', 0.1, 0.06);
        playTone(440, 0.12, 'triangle', 0.08, 0.16);
        break;
      case 'success':
        playTone(523.25, 0.14, 'triangle', 0.12, 0);
        playTone(659.25, 0.14, 'triangle', 0.12, 0.1);
        playTone(783.99, 0.24, 'triangle', 0.14, 0.2);
        break;
      case 'fanfare':
        playTone(523.25, 0.12, 'triangle', 0.12, 0);
        playTone(659.25, 0.12, 'triangle', 0.12, 0.1);
        playTone(783.99, 0.12, 'triangle', 0.12, 0.2);
        playTone(1046.5, 0.35, 'triangle', 0.15, 0.3);
        break;
      default:
        playTone(440, 0.08, 'sine', 0.08);
    }
  }

  function speak(text) {
    if (!soundEnabled || !('speechSynthesis' in window) || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = slowMode ? 0.74 : 0.96;
      utter.pitch = 1.0;
      const voice = pickEnglishVoice();
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Ignore speech errors on restricted environments
    }
  }

  function stop() {
    if ('speechSynthesis' in window && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  function toggleSlow() {
    slowMode = !slowMode;
    try {
      localStorage.setItem(SLOW_KEY, slowMode ? '1' : '0');
    } catch (_) {}
    play('click');
    return slowMode;
  }

  function isSlow() {
    return slowMode;
  }

  function toggle() {
    soundEnabled = !soundEnabled;
    if (soundEnabled) play('click');
    else stop();
    return soundEnabled;
  }

  function isEnabled() {
    return soundEnabled;
  }

  return { play, speak, stop, toggle, isEnabled, toggleSlow, isSlow };
})();
