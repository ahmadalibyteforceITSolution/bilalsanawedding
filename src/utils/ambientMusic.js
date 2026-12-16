import { WEDDING_DATA } from '../data/wedding';

// Pure file-based audio controller — plays ONLY the uploaded wedding MP3.
// Zero synthesized/dummy fallback audio.

class WeddingMusicPlayer {
  constructor() {
    this.audioEl = null;
    this.listeners = new Set();
    if (typeof window !== 'undefined') {
      this.initAudio();
    }
  }

  initAudio() {
    if (this.audioEl || !WEDDING_DATA.customMusicUrl) return;
    const audio = new Audio(WEDDING_DATA.customMusicUrl);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.75;
    audio.setAttribute('playsinline', '');

    const notify = () => {
      const playing = !audio.paused && !audio.ended;
      this.listeners.forEach((cb) => cb(playing));
    };

    audio.addEventListener('play', notify);
    audio.addEventListener('playing', notify);
    audio.addEventListener('pause', notify);
    audio.addEventListener('ended', notify);

    this.audioEl = audio;
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  get isPlaying() {
    return Boolean(this.audioEl && !this.audioEl.paused && !this.audioEl.ended);
  }

  // Must be called directly inside a user gesture handler for mobile browsers
  start() {
    this.initAudio();
    if (!this.audioEl) return Promise.resolve(false);
    if (!this.audioEl.paused) return Promise.resolve(true);

    try {
      const playPromise = this.audioEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        return playPromise
          .then(() => true)
          .catch(() => false);
      }
      return Promise.resolve(true);
    } catch {
      return Promise.resolve(false);
    }
  }

  stop() {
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
