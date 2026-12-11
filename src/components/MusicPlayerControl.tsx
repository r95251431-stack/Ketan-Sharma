import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { HOLIDAY_TRACKS, type HolidayTrackId } from '../audio/holidayMusicPlayer';

interface MusicPlayerControlProps {
  isPlaying: boolean;
  trackId: HolidayTrackId;
  volume: number;
  isMuted: boolean;
  onTogglePlay: () => void;
  onChangeTrack: (trackId: HolidayTrackId) => void;
  onChangeVolume: (volume: number) => void;
  onToggleMute: () => void;
}

export function MusicPlayerControl({
  isPlaying,
  trackId,
  volume,
  isMuted,
  onTogglePlay,
  onChangeTrack,
  onChangeVolume,
  onToggleMute,
}: MusicPlayerControlProps) {
  const activeTrack = HOLIDAY_TRACKS.find((t) => t.id === trackId) ?? HOLIDAY_TRACKS[0];

  return (
    <section
      aria-label="Holiday background music player"
      className="rounded-2xl border border-white/12 bg-zinc-950/85 p-4 backdrop-blur-md"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? 'Pause holiday music' : 'Play holiday music'}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold whitespace-nowrap text-zinc-950 transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Pause Music</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Play Music</span>
              </>
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-stone-400">
              <Music className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {isPlaying ? 'Now Playing' : 'Holiday Soundtrack'}
              </span>
            </div>
            <p className="truncate text-sm font-medium text-amber-50">
              {activeTrack.title}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted || volume === 0 ? 'Unmute music' : 'Mute music'}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/6 text-stone-200 transition-colors hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <label htmlFor="music-volume" className="sr-only">
            Music volume
          </label>
          <input
            id="music-volume"
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
            className="h-1.5 w-20 cursor-pointer accent-[var(--accent)]"
          />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-3">
        {HOLIDAY_TRACKS.map((track) => {
          const isSelected = track.id === trackId;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => onChangeTrack(track.id)}
              aria-pressed={isSelected}
              className={`min-h-[36px] cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                isSelected
                  ? 'bg-white/15 text-amber-200'
                  : 'bg-white/5 text-stone-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {track.title}
            </button>
          );
        })}
      </div>
    </section>
  );
}
