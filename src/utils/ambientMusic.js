import { WEDDING_DATA } from '../data/wedding';

// Single-instance file-based audio controller — plays ONLY the uploaded wedding MP3.
// - Guarantees only one HTMLAudioElement exists on the page (prevents duplicate/echo playback).
// - Attempts autoplay immediately on link open, and reliably unlocks on the very first
//   user interaction (including iOS Safari & WhatsApp/Instagram in-app browsers) if the
//   browser's autoplay policy defers sound until a gesture.

const GLOBAL_AUDIO_KEY = '__bilalSanaWeddingAudioEl';

class WeddingMusicPlayer {
  constructor() {
    this.audioEl = null;
    this.listeners = new Set();
    this.userMuted = false;
    this.unlockBound = false;
    this.pendingPlay = null;

    this.handleUnlock = this.handleUnlock.bind(this);
    this.handleVisibilityOrPageShow = this.handleVisibilityOrPageShow.bind(this);

    if (typeof window !== 'undefined') {
      this.initAudio();
      this.tryAutoplay();
      window.addEventListener('pageshow', this.handleVisibilityOrPageShow);
      document.addEventListener('visibilitychange', this.handleVisibilityOrPageShow);
    }
  }

  initAudio() {
    if (this.audioEl || !WEDDING_DATA.customMusicUrl || typeof window === 'undefined') return;

    // Reuse existing global audio element if module was ever evaluated more than once
    let audio = window[GLOBAL_AUDIO_KEY];
    if (!audio) {
      audio = new Audio(WEDDING_DATA.customMusicUrl);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0.75;
      audio.setAttribute('playsinline', '');
      audio.setAttribute('webkit-playsinline', '');
      window[GLOBAL_AUDIO_KEY] = audio;
    } else if (audio.getAttribute('src') !== WEDDING_DATA.customMusicUrl) {
      audio.pause();
      audio.src = WEDDING_DATA.customMusicUrl;
      audio.load();
    }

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
    audio.addEventListener('canplay', () => {
      if (!this.userMuted && audio.paused && !this.pendingPlay) {
        this.tryAutoplay();
      }
    });

    this.audioEl = audio;
  }

  addUnlockListeners() {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;
    window.addEventListener('pointerdown', this.handleUnlock, { passive: true, capture: true });
    window.addEventListener('touchstart', this.handleUnlock, { passive: true, capture: true });
    window.addEventListener('touchend', this.handleUnlock, { passive: true, capture: true });
    window.addEventListener('click', this.handleUnlock, { passive: true, capture: true });
    window.addEventListener('keydown', this.handleUnlock, { passive: true, capture: true });
  }

  removeUnlockListeners() {
    if (!this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = false;
    window.removeEventListener('pointerdown', this.handleUnlock, { capture: true });
    window.removeEventListener('touchstart', this.handleUnlock, { capture: true });
    window.removeEventListener('touchend', this.handleUnlock, { capture: true });
    window.removeEventListener('click', this.handleUnlock, { capture: true });
    window.removeEventListener('keydown', this.handleUnlock, { capture: true });
  }

  handleUnlock(event) {
    if (this.userMuted) {
      this.removeUnlockListeners();
      return;
    }
    // Never fight with the explicit Mute / Play toggle button
    if (event?.target && typeof event.target.closest === 'function') {
      if (event.target.closest('[data-music-toggle="true"]')) {
        return;
      }
    }
    this.start();
  }

  handleVisibilityOrPageShow() {
    if (document.visibilityState === 'visible' && !this.userMuted && !this.isPlaying) {
      this.tryAutoplay();
    }
  }

  tryAutoplay() {
    if (this.userMuted) return;
    this.initAudio();
    if (!this.audioEl || this.isPlaying || this.pendingPlay) return;

    this.start();
  }

  subscribe(callback) {
    this.listeners.add(callback);
    callback(this.isPlaying);
    return () => this.listeners.delete(callback);
  }

  get isPlaying() {
    return Boolean(this.audioEl && !this.audioEl.paused && !this.audioEl.ended);
  }

  // Safe, deduplicated start — safe to call from autoplay or any user gesture handler
  start() {
    this.userMuted = false;
    this.initAudio();
    if (!this.audioEl) return Promise.resolve(false);
    if (this.isPlaying) {
      this.removeUnlockListeners();
      return Promise.resolve(true);
    }
    if (this.pendingPlay) {
      return this.pendingPlay;
    }

    try {
      const playPromise = this.audioEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        this.pendingPlay = playPromise
          .then(() => {
            this.pendingPlay = null;
            if (this.userMuted) {
              this.audioEl.pause();
              return false;
            }
            this.removeUnlockListeners();
            return true;
          })
          .catch(() => {
            this.pendingPlay = null;
            // Browser blocked autoplay before interaction — unlock on very first tap/click/key
            if (!this.userMuted) {
              this.addUnlockListeners();
            }
            return false;
          });
        return this.pendingPlay;
      }
      this.removeUnlockListeners();
      return Promise.resolve(true);
    } catch {
      this.pendingPlay = null;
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
