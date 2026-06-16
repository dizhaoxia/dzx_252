import { Howl } from 'howler';

class SoundManager {
  private sounds: Map<string, Howl> = new Map();
  private backgroundMusic: Howl | null = null;
  private soundEnabled: boolean = true;
  private musicEnabled: boolean = true;

  constructor() {
    this.initializeSounds();
  }

  private createTone(frequency: number, duration: number, type: OscillatorType = 'sine'): Howl {
    const sampleRate = 44100;
    const samples = sampleRate * duration;
    const buffer = new AudioContext().createBuffer(1, samples, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < samples; i++) {
      const t = i / sampleRate;
      const envelope = Math.exp(-t * 5);
      data[i] = Math.sin(2 * Math.PI * frequency * t) * envelope * 0.3;
    }

    const wav = this.bufferToWav(buffer);
    const blob = new Blob([wav], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);

    return new Howl({
      src: [url],
      volume: 0.5,
    });
  }

  private bufferToWav(buffer: AudioBuffer): ArrayBuffer {
    const numChannels = buffer.numberOfChannels;
    const sampleRate = buffer.sampleRate;
    const format = 1;
    const bitDepth = 16;

    const bytesPerSample = bitDepth / 8;
    const blockAlign = numChannels * bytesPerSample;

    const dataLength = buffer.length * blockAlign;
    const bufferLength = 44 + dataLength;

    const arrayBuffer = new ArrayBuffer(bufferLength);
    const view = new DataView(arrayBuffer);

    const writeString = (offset: number, string: string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };

    writeString(0, 'RIFF');
    view.setUint32(4, bufferLength - 8, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, format, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitDepth, true);
    writeString(36, 'data');
    view.setUint32(40, dataLength, true);

    const channels: Float32Array[] = [];
    for (let i = 0; i < numChannels; i++) {
      channels.push(buffer.getChannelData(i));
    }

    let offset = 44;
    for (let i = 0; i < buffer.length; i++) {
      for (let ch = 0; ch < numChannels; ch++) {
        const sample = Math.max(-1, Math.min(1, channels[ch][i]));
        const intSample = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
        view.setInt16(offset, intSample, true);
        offset += 2;
      }
    }

    return arrayBuffer;
  }

  private initializeSounds() {
    this.sounds.set('click', this.createTone(800, 0.1, 'sine'));
    this.sounds.set('success', this.createSuccessSound());
    this.sounds.set('error', this.createTone(200, 0.3, 'square'));
    this.sounds.set('coin', this.createTone(1200, 0.15, 'sine'));
    this.sounds.set('victory', this.createVictorySound());
    this.createBackgroundMusic();
  }

  private createSuccessSound(): Howl {
    const sampleRate = 44100;
    const duration = 0.5;
    const samples = sampleRate * duration;
    const buffer = new AudioContext().createBuffer(1, samples, sampleRate);
    const data = buffer.getChannelData(0);

    const notes = [523.25, 659.25, 783.99, 1046.50];
    const noteDuration = duration / notes.length;

    for (let i = 0; i < samples; i++) {
      const t = i / sampleRate;
      const noteIndex = Math.floor(t / noteDuration);
      const freq = notes[Math.min(noteIndex, notes.length - 1)];
      const localT = t - noteIndex * noteDuration;
      const envelope = Math.exp(-localT * 8);
      data[i] = Math.sin(2 * Math.PI * freq * t) * envelope * 0.3;
    }

    const wav = this.bufferToWav(buffer);
    const blob = new Blob([wav], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);

    return new Howl({ src: [url], volume: 0.6 });
  }

  private createVictorySound(): Howl {
    const sampleRate = 44100;
    const duration = 2;
    const samples = sampleRate * duration;
    const buffer = new AudioContext().createBuffer(1, samples, sampleRate);
    const data = buffer.getChannelData(0);

    const melody = [
      { freq: 523.25, dur: 0.15 },
      { freq: 659.25, dur: 0.15 },
      { freq: 783.99, dur: 0.15 },
      { freq: 1046.50, dur: 0.3 },
      { freq: 783.99, dur: 0.15 },
      { freq: 1046.50, dur: 0.45 },
    ];

    let pos = 0;
    for (const note of melody) {
      const noteSamples = Math.floor(note.dur * sampleRate);
      for (let i = 0; i < noteSamples && pos < samples; i++, pos++) {
        const t = i / sampleRate;
        const envelope = Math.exp(-t * 4);
        data[pos] = Math.sin(2 * Math.PI * note.freq * (pos / sampleRate)) * envelope * 0.3;
      }
    }

    const wav = this.bufferToWav(buffer);
    const blob = new Blob([wav], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);

    return new Howl({ src: [url], volume: 0.7 });
  }

  private createBackgroundMusic() {
    const sampleRate = 44100;
    const duration = 8;
    const samples = sampleRate * duration;
    const buffer = new AudioContext().createBuffer(1, samples, sampleRate);
    const data = buffer.getChannelData(0);

    const chord = [261.63, 329.63, 392.00];
    for (let i = 0; i < samples; i++) {
      const t = i / sampleRate;
      let sample = 0;
      for (const freq of chord) {
        sample += Math.sin(2 * Math.PI * freq * t) * 0.1;
      }
      const envelope = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.25 * t);
      data[i] = sample * envelope * 0.15;
    }

    const wav = this.bufferToWav(buffer);
    const blob = new Blob([wav], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);

    this.backgroundMusic = new Howl({
      src: [url],
      loop: true,
      volume: 0.2,
    });
  }

  playClick() {
    if (this.soundEnabled) {
      this.sounds.get('click')?.play();
    }
  }

  playSuccess() {
    if (this.soundEnabled) {
      this.sounds.get('success')?.play();
    }
  }

  playError() {
    if (this.soundEnabled) {
      this.sounds.get('error')?.play();
    }
  }

  playCoin() {
    if (this.soundEnabled) {
      this.sounds.get('coin')?.play();
    }
  }

  playVictory() {
    if (this.soundEnabled) {
      this.sounds.get('victory')?.play();
    }
  }

  playBackgroundMusic() {
    if (this.musicEnabled && this.backgroundMusic && !this.backgroundMusic.playing()) {
      this.backgroundMusic.play();
    }
  }

  stopBackgroundMusic() {
    if (this.backgroundMusic) {
      this.backgroundMusic.stop();
    }
  }

  setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
  }

  setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (enabled) {
      this.playBackgroundMusic();
    } else {
      this.stopBackgroundMusic();
    }
  }
}

export const soundManager = new SoundManager();
