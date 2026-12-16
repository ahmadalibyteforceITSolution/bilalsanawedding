// Ambient Wedding Music Controller
// Supports dropping your own `public/music.mp3` (e.g. Ranjha or instrumental)
// and falls back to a gentle, warm synthesized Raag-inspired ambient melody.

class AmbientWeddingAudio {
  constructor() {
    this.isPlaying = false;
    this.audioEl = null;
    this.useCustomFile = false;
    this.ctx = null;
    this.masterGain = null;
    this.timerId = null;
    this.droneOscs = [];
  }

  async start() {
    if (this.isPlaying) return true;

    // First try custom /music.mp3 if user added one to public/
    try {
      const res = await fetch('/music.mp3', { method: 'HEAD' });
      if (res.ok && res.headers.get('content-type')?.includes('audio')) {
        this.useCustomFile = true;
        if (!this.audioEl) {
          this.audioEl = new Audio('/music.mp3');
          this.audioEl.loop = true;
          this.audioEl.volume = 0.45;
        }
        await this.audioEl.play();
        this.isPlaying = true;
        return true;
      }
    } catch {
      // Fallback to gentle synthesized instrumental
    }

    return this.startSynth();
  }

  startSynth() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.16, this.ctx.currentTime + 2.2);
      this.masterGain.connect(this.ctx.destination);

      // Soft warm tanpura-style drone (Sa - Pa: D3 & A3)
      const droneFreqs = [146.83, 220.0];
      this.droneOscs = droneFreqs.map((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.value = idx === 0 ? 0.12 : 0.07;
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start();
        return osc;
      });

      // Serene Raag Yaman / Bhopali inspired pentatonic notes (D4, E4, F#4, A4, B4, D5, E5)
      const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25];
      const pattern = [0, 2, 3, 5, 4, 3, 2, 1, 0, 3, 4, 6, 5, 3, 2, 0];
      let step = 0;

      const playPluck = () => {
        if (!this.ctx || !this.masterGain) return;
        const now = this.ctx.currentTime;
        const freq = scale[pattern[step % pattern.length]];
        step += 1;

        const osc = this.ctx.createOscillator();
        const harmonic = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        harmonic.type = 'sine';
        harmonic.frequency.setValueAtTime(freq * 2, now);

        const harmGain = this.ctx.createGain();
        harmGain.gain.value = 0.22;

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.24, now + 0.08);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

        osc.connect(noteGain);
        harmonic.connect(harmGain);
        harmGain.connect(noteGain);
        noteGain.connect(this.masterGain);

        osc.start(now);
        harmonic.start(now);
        osc.stop(now + 2.9);
        harmonic.stop(now + 2.9);
      };

      playPluck();
      this.timerId = window.setInterval(playPluck, 1650);
      this.isPlaying = true;
      return true;
    } catch {
      return false;
    }
  }

  stop() {
    if (!this.isPlaying) return;
    if (this.useCustomFile && this.audioEl) {
      this.audioEl.pause();
    } else {
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
      }
      if (this.masterGain && this.ctx) {
        try {
          this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.4);
        } catch {
          // ignore
        }
      }
      const oscs = this.droneOscs;
      this.droneOscs = [];
      setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {
            // ignore
          }
        });
      }, 450);
    }
    this.isPlaying = false;
  }

  async toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }
}

export const weddingAudio = new AmbientWeddingAudio();
