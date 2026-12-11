export type HolidayTrackId = 'jingle-bells' | 'merry-christmas' | 'deck-the-halls';

export interface HolidayTrack {
  id: HolidayTrackId;
  title: string;
  tempoBpm: number;
  melody: Array<[string | null, number]>;
  bass: Array<[string | null, number]>;
}

const NOTE_FREQS: Record<string, number> = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  'F#4': 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  'F#5': 739.99,
  G5: 783.99,
  A5: 880.0,
};

export const HOLIDAY_TRACKS: HolidayTrack[] = [
  {
    id: 'jingle-bells',
    title: 'Jingle Bells',
    tempoBpm: 136,
    melody: [
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5],
      ['E5', 4],
      ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
      ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1],
      ['D5', 2], ['G5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5],
      ['E5', 4],
      ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
      ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1],
      ['C5', 3.5], [null, 0.5],
    ],
    bass: [
      ['C3', 2], ['G3', 2],
      ['C3', 2], ['G3', 2],
      ['C3', 2], ['G3', 2],
      ['C3', 1], ['E3', 1], ['G3', 1], ['C4', 1],
      ['F3', 2], ['C4', 2],
      ['C3', 2], ['G3', 2],
      ['G3', 2], ['D3', 2],
      ['G3', 2], ['B3', 2],
      ['C3', 2], ['G3', 2],
      ['C3', 2], ['G3', 2],
      ['C3', 2], ['G3', 2],
      ['C3', 2], ['E3', 2],
      ['F3', 2], ['C4', 2],
      ['C3', 2], ['G3', 2],
      ['G3', 2], ['B3', 2],
      ['C3', 3], ['G3', 1],
    ],
  },
  {
    id: 'merry-christmas',
    title: 'We Wish You a Merry Christmas',
    tempoBpm: 132,
    melody: [
      ['D4', 1],
      ['G4', 1], ['G4', 0.5], ['A4', 0.5], ['G4', 0.5], ['F#4', 0.5],
      ['E4', 1], ['E4', 1], ['E4', 1],
      ['A4', 1], ['A4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 0.5],
      ['F#4', 1], ['D4', 1], ['D4', 1],
      ['B4', 1], ['B4', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5],
      ['G4', 1], ['E4', 1], ['D4', 0.5], ['D4', 0.5],
      ['E4', 1], ['A4', 1], ['F#4', 1],
      ['G4', 2], ['D4', 1],
      ['G4', 1], ['G4', 1], ['G4', 1],
      ['F#4', 2], ['F#4', 1],
      ['G4', 1], ['F#4', 1], ['E4', 1],
      ['D4', 2], ['A4', 1],
      ['B4', 1], ['A4', 1], ['G4', 1],
      ['D5', 1], ['D4', 1], ['D4', 0.5], ['D4', 0.5],
      ['E4', 1], ['A4', 1], ['F#4', 1],
      ['G4', 2], [null, 1],
    ],
    bass: [
      [null, 1],
      ['G3', 3],
      ['C3', 3],
      ['A3', 3],
      ['D3', 3],
      ['G3', 3],
      ['E3', 3],
      ['C3', 1.5], ['D3', 1.5],
      ['G3', 3],
      ['G3', 3],
      ['D3', 3],
      ['E3', 3],
      ['D3', 3],
      ['G3', 3],
      ['D3', 3],
      ['C3', 1.5], ['D3', 1.5],
      ['G3', 3],
    ],
  },
  {
    id: 'deck-the-halls',
    title: 'Deck the Halls',
    tempoBpm: 124,
    melody: [
      ['G5', 1.5], ['F5', 0.5], ['E5', 1], ['D5', 1],
      ['C5', 1], ['D5', 1], ['E5', 1], ['C5', 1],
      ['D5', 0.5], ['E5', 0.5], ['F5', 0.5], ['D5', 0.5], ['E5', 1.5], ['D5', 0.5],
      ['C5', 1], ['B4', 1], ['C5', 2],
      ['G5', 1.5], ['F5', 0.5], ['E5', 1], ['D5', 1],
      ['C5', 1], ['D5', 1], ['E5', 1], ['C5', 1],
      ['D5', 0.5], ['E5', 0.5], ['F5', 0.5], ['D5', 0.5], ['E5', 1.5], ['D5', 0.5],
      ['C5', 1], ['B4', 1], ['C5', 2],
    ],
    bass: [
      ['C3', 2], ['G3', 2],
      ['C3', 2], ['A3', 2],
      ['F3', 2], ['G3', 2],
      ['C3', 2], ['G3', 2],
      ['C3', 2], ['G3', 2],
      ['C3', 2], ['A3', 2],
      ['F3', 2], ['G3', 2],
      ['C3', 3], ['G3', 1],
    ],
  },
];

interface ScheduledEvent {
  note: string;
  startBeat: number;
  durationBeats: number;
  voice: 'melody' | 'bass';
}

function buildTrackEvents(track: HolidayTrack): { events: ScheduledEvent[]; totalBeats: number } {
  const events: ScheduledEvent[] = [];

  let melodyBeat = 0;
  for (const [note, beats] of track.melody) {
    if (note) {
      events.push({ note, startBeat: melodyBeat, durationBeats: beats, voice: 'melody' });
    }
    melodyBeat += beats;
  }

  let bassBeat = 0;
  for (const [note, beats] of track.bass) {
    if (note) {
      events.push({ note, startBeat: bassBeat, durationBeats: beats, voice: 'bass' });
    }
    bassBeat += beats;
  }

  return {
    events,
    totalBeats: Math.max(melodyBeat, bassBeat),
  };
}

export class HolidayMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private feedbackGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private schedulerId: number | null = null;
  private isPlaying = false;
  private volume = 0.6;
  private currentTrack: HolidayTrack = HOLIDAY_TRACKS[0];
  private trackEvents: ScheduledEvent[] = [];
  private totalBeats = 0;
  private loopStartTime = 0;
  private scheduledUntilBeat = 0;
  private activeNodes: Set<AudioNode> = new Set();

  constructor() {
    this.loadTrackData(this.currentTrack);
  }

  private loadTrackData(track: HolidayTrack) {
    this.currentTrack = track;
    const built = buildTrackEvents(track);
    this.trackEvents = built.events;
    this.totalBeats = built.totalBeats;
  }

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.45;
      this.masterGain.connect(this.ctx.destination);

      // Gentle music-box echo for warm holiday ambience
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.24;
      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.value = 0.22;
      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.22;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 2400;

      this.delayNode.connect(filter);
      filter.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      filter.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);
    }
  }

  public setVolume(value: number) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.45, this.ctx.currentTime, 0.03);
    }
  }

  public setTrack(trackId: HolidayTrackId) {
    const found = HOLIDAY_TRACKS.find((t) => t.id === trackId);
    if (!found || found.id === this.currentTrack.id) return;

    const wasPlaying = this.isPlaying;
    if (wasPlaying) {
      this.pause();
    }
    this.loadTrackData(found);
    if (wasPlaying) {
      void this.play();
    }
  }

  public async play(): Promise<void> {
    this.ensureContext();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.isPlaying) return;

    this.isPlaying = true;
    this.loopStartTime = this.ctx.currentTime + 0.05;
    this.scheduledUntilBeat = 0;

    this.scheduleAhead();
    this.schedulerId = window.setInterval(() => this.scheduleAhead(), 80);
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.schedulerId !== null) {
      clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    this.stopActiveNodes();
  }

  public dispose(): void {
    this.pause();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }

  private stopActiveNodes() {
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    this.activeNodes.clear();
  }

  private scheduleAhead() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;

    const secondsPerBeat = 60 / this.currentTrack.tempoBpm;
    const lookaheadSeconds = 0.25;
    const now = this.ctx.currentTime;
    const currentBeat = (now - this.loopStartTime) / secondsPerBeat;
    const targetBeat = currentBeat + lookaheadSeconds / secondsPerBeat;

    while (this.scheduledUntilBeat < targetBeat) {
      const cycleIndex = Math.floor(this.scheduledUntilBeat / this.totalBeats);
      const cycleStartBeat = cycleIndex * this.totalBeats;
      const cycleEndBeat = cycleStartBeat + this.totalBeats;
      const windowEnd = Math.min(targetBeat, cycleEndBeat);

      for (const ev of this.trackEvents) {
        const absBeat = cycleStartBeat + ev.startBeat;
        if (absBeat >= this.scheduledUntilBeat && absBeat < windowEnd) {
          const startTime = this.loopStartTime + absBeat * secondsPerBeat;
          const duration = Math.max(0.08, ev.durationBeats * secondsPerBeat * 0.92);
          this.triggerVoice(ev.note, startTime, duration, ev.voice);
        }
      }

      this.scheduledUntilBeat = windowEnd;
    }
  }

  private triggerVoice(
    note: string,
    startTime: number,
    duration: number,
    voice: 'melody' | 'bass'
  ) {
    const freq = NOTE_FREQS[note];
    if (!freq || !this.ctx || !this.masterGain || !this.delayNode) return;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    if (voice === 'melody') {
      // Warm celesta / music-box chime
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, startTime);
      overtoneGain.gain.setValueAtTime(0.18, startTime);
      overtoneGain.gain.exponentialRampToValueAtTime(0.001, startTime + Math.min(duration, 0.35));

      noteGain.gain.setValueAtTime(0.0001, startTime);
      noteGain.gain.linearRampToValueAtTime(0.32, startTime + 0.014);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration + 0.14);

      osc.connect(noteGain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(noteGain);
      noteGain.connect(this.masterGain);
      noteGain.connect(this.delayNode);
    } else {
      // Soft warm accompaniment pad
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 1.5, startTime); // gentle fifth
      overtoneGain.gain.setValueAtTime(0.1, startTime);

      noteGain.gain.setValueAtTime(0.0001, startTime);
      noteGain.gain.linearRampToValueAtTime(0.16, startTime + 0.03);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration + 0.08);

      osc.connect(noteGain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(noteGain);
      noteGain.connect(this.masterGain);
    }

    const stopTime = startTime + duration + 0.2;
    this.activeNodes.add(osc);
    this.activeNodes.add(overtone);

    osc.onended = () => {
      this.activeNodes.delete(osc);
      this.activeNodes.delete(overtone);
      noteGain.disconnect();
    };

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(stopTime);
    overtone.stop(stopTime);
  }
}
