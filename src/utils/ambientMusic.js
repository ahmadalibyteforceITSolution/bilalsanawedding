import { WEDDING_DATA } from '../data/wedding';

// Pure file-based audio controller — plays ONLY the uploaded wedding MP3.
// Autoplays by default on load, and unlocks on the very first user gesture if
// the browser's autoplay policy defers playback.

class WeddingMusicPlayer {
  constructor() {
    this.audioEl = null;
    this.listeners = new Set();
    this.userMuted = false;
    this.unlockBound = false;
    this.handleUnlock = this.handleUnlock.bind(this);

    if (typeof window !== 'undefined') {
      this.initAudio();
      this.tryAutoplay();
    }
  }

  initAudio() {
    if (this.audioEl || !WEDDING_DATA.customMusicUrl) return;
    const audio = new Audio(WEDDING_DATA.customMusicUrl);
    audio.loop = true;
    audio.autoplay = true;
    audio.preload = 'auto';
    audio.volume = 0.75;
    audio.setAttribute('playsinline', '');

    const notify = () => {
      const playing = !audio.paused && !audio.ended;
      if (playing) {
        this.removeUnlockListeners();
      }
      this.listeners.forEach((cb) => cb(playing));
    };

    audio.addEventListener('play', notify);
    audio.addEventListener('playing', notify);
    audio.addEventListener('pause', notify);
    audio.addEventListener('ended', notify);

    this.audioEl = audio;
  }

  addUnlockListeners() {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;
    window.addEventListener('pointerdown', this.handleUnlock, { passive: true, capture: true });
    window.addEventListener('touchstart', this.handleUnlock, { passive: true, capture: true });
    window.addEventListener('click', this.handleUnlock, { passive: true, capture: true });
    window.addEventListener('keydown', this.handleUnlock, { passive: true, capture: true });
  }

  removeUnlockListeners() {
    if (!this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = false;
    window.removeEventListener('pointerdown', this.handleUnlock, { capture: true });
    window.removeEventListener('touchstart', this.handleUnlock, { capture: true });
    window.removeEventListener('click', this.handleUnlock, { capture: true });
    window.removeEventListener('keydown', this.handleUnlock, { capture: true });
  }

  handleUnlock() {
    if (this.userMuted) {
      this.removeUnlockListeners();
      return;
    }
    this.start();
  }

  tryAutoplay() {
    if (this.userMuted) return;
    this.initAudio();
    if (!this.audioEl) return;

    try {
      const playPromise = this.audioEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            this.removeUnlockListeners();
          })
          .catch(() => {
            // Browser blocked autoplay before interaction — start on very first tap/click/key
            this.addUnlockListeners();
          });
      }
    } catch {
      this.addUnlockListeners();
    }
  }

  subscribe(callback) {
    this.listeners.add(callback);
    callback(this.isPlaying);
    return () => this.listeners.delete(callback);
  }

  get isPlaying() {
    return Boolean(this.audioEl && !this.audioEl.paused && !this.audioEl.ended);
  }

  // Must be called directly inside a user gesture handler for mobile browsers
  start() {
    this.userMuted = false;
    this.initAudio();
    if (!this.audioEl) return Promise.resolve(false);
    if (!this.audioEl.paused) {
      this.removeUnlockListeners();
      return Promise.resolve(true);
    }

    try {
      const playPromise = this.audioEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        return playPromise
          .then(() => {
            this.removeUnlockListeners();
            return true;
          })
          .catch(() => {
            this.addUnlockListeners();
            return false;
          });
      }
      this.removeUnlockListeners();
      return Promise.resolve(true);
    } catch {
      this.addUnlockListeners();
      return Promise.resolve(false);
    }
  }

  stop() {
    this.userMuted = true;
    this.removeUnlockListeners();
    if (!this.audioEl) return;
    this.audioEl.pause();
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return Promise.resolve(false);
    }
    return this.start();
  }
}

export const weddingAudio = new WeddingMusicPlayer();
