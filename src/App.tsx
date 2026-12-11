import { Check, Copy, Palette, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HolidayMusicEngine, type HolidayTrackId } from './audio/holidayMusicPlayer';
import { ChristmasTree } from './components/ChristmasTree';
import { FairyLights } from './components/FairyLights';
import { MusicPlayerControl } from './components/MusicPlayerControl';
import { Snowfall } from './components/Snowfall';

const DEFAULT_NAME = 'Dear Friend';
const DEFAULT_MESSAGE =
  'May your home be filled with warmth, laughter, and peaceful moments this season.';

type ThemeMode = 'classic' | 'cozy';

function getInitialStateFromUrl(): {
  name: string;
  message: string;
  theme: ThemeMode;
} {
  if (typeof window === 'undefined') {
    return { name: DEFAULT_NAME, message: DEFAULT_MESSAGE, theme: 'classic' };
  }
  const params = new URLSearchParams(window.location.search);
  const qName = (params.get('name') || '').trim();
  const qMsg = (params.get('msg') || '').trim();
  const qTheme = params.get('theme');

  return {
    name: qName || DEFAULT_NAME,
    message: qMsg || DEFAULT_MESSAGE,
    theme: qTheme === 'cozy' ? 'cozy' : 'classic',
  };
}

export default function App() {
  const initial = useRef(getInitialStateFromUrl()).current;

  const [recipientName, setRecipientName] = useState(initial.name);
  const [greetingMessage, setGreetingMessage] = useState(initial.message);
  const [theme, setTheme] = useState<ThemeMode>(initial.theme);
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  // Music player state
  const engineRef = useRef<HolidayMusicEngine | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackId, setTrackId] = useState<HolidayTrackId>('jingle-bells');
  const [volume, setVolume] = useState(0.65);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const root = document.body;
    if (theme === 'cozy') {
      root.classList.add('theme-cozy');
    } else {
      root.classList.remove('theme-cozy');
    }
  }, [theme]);

  useEffect(() => {
    const engine = new HolidayMusicEngine();
    engine.setVolume(volume);
    engineRef.current = engine;

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const displayRecipient = recipientName.trim() || DEFAULT_NAME;
  const displayGreeting = greetingMessage.trim() || DEFAULT_MESSAGE;

  const handleTogglePlay = async () => {
    const engine = engineRef.current;
    if (!engine) return;

    if (isPlaying) {
      engine.pause();
      setIsPlaying(false);
    } else {
      await engine.play();
      setIsPlaying(true);
    }
  };

  const handleChangeTrack = (nextTrack: HolidayTrackId) => {
    setTrackId(nextTrack);
    engineRef.current?.setTrack(nextTrack);
  };

  const handleChangeVolume = (nextVolume: number) => {
    setVolume(nextVolume);
    if (nextVolume > 0 && isMuted) {
      setIsMuted(false);
    }
    engineRef.current?.setVolume(nextVolume);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    engineRef.current?.setVolume(nextMuted ? 0 : volume);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'classic' ? 'cozy' : 'classic'));
    setFeedback('');
    setCopied(false);
  };

  const handleCopyShareLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('name', displayRecipient);
    url.searchParams.set('msg', displayGreeting);
    if (theme === 'cozy') {
      url.searchParams.set('theme', 'cozy');
    } else {
      url.searchParams.delete('theme');
    }

    const shareUrl = url.toString();
    window.history.replaceState(null, '', url.pathname + url.search);

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setFeedback(`Copied link: ${shareUrl}`);
    } catch {
      setCopied(false);
      setFeedback(`Share URL: ${shareUrl}`);
    }
  };

  const handleReset = () => {
    setTheme('classic');
    setRecipientName(DEFAULT_NAME);
    setGreetingMessage(DEFAULT_MESSAGE);
    setCopied(false);
    setFeedback('Reset to defaults.');
    window.history.replaceState(null, '', window.location.pathname);
  };

  return (
    <div className="relative min-h-screen w-full px-4 pt-12 pb-12 sm:px-6 lg:px-10">
      <FairyLights />
      <Snowfall />

      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Left / Primary Focal Anchor: Holiday Greeting Card */}
        <section
          aria-live="polite"
          className="rounded-[26px] border-[1.5px] border-[var(--accent)] bg-[linear-gradient(155deg,var(--card-grad-1),var(--card-grad-2))] px-6 py-8 text-center shadow-[0_22px_54px_rgba(0,0,0,0.55),inset_0_0_28px_var(--accent-soft)] sm:px-8 sm:py-10 lg:col-span-7"
        >
          <p className="mb-3 text-xs font-medium tracking-[0.18em] uppercase text-[var(--accent)]">
            Holiday Greetings · Season 2026
          </p>

          <h1 className="font-display mb-4 text-[clamp(2rem,5vw,3rem)] leading-tight font-bold text-balance text-[var(--accent)] drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]">
            Merry Christmas
          </h1>

          <ChristmasTree />

          <div className="font-display mt-3 mb-3 text-[clamp(1.85rem,4.5vw,2.75rem)] leading-tight font-bold break-words text-white [text-shadow:0_3px_16px_var(--accent-soft)]">
            {displayRecipient}
          </div>

          <p className="mx-auto max-w-md text-base leading-relaxed break-words text-[var(--text-main)] sm:text-[1.06rem]">
            {displayGreeting}
          </p>
        </section>

        {/* Right Column: Background Music Player + Personalize Card Controls */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <MusicPlayerControl
            isPlaying={isPlaying}
            trackId={trackId}
            volume={volume}
            isMuted={isMuted}
            onTogglePlay={handleTogglePlay}
            onChangeTrack={handleChangeTrack}
            onChangeVolume={handleChangeVolume}
            onToggleMute={handleToggleMute}
          />

          <section
            aria-label="Personalize greeting card"
            className="rounded-2xl border border-white/14 bg-zinc-950/88 p-5 backdrop-blur-md"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[var(--accent)]">
                Personalize Card
              </h2>
              <button
                type="button"
                onClick={handleToggleTheme}
                className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/16 bg-white/8 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-amber-50 transition-colors hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Palette: {theme === 'cozy' ? 'Cozy' : 'Classic'}</span>
              </button>
            </div>

            <div className="mb-3.5">
              <label
                htmlFor="recipient-name"
                className="mb-1.5 block text-xs font-medium text-stone-300"
              >
                Recipient Name
              </label>
              <input
                id="recipient-name"
                type="text"
                maxLength={45}
                value={recipientName}
                onChange={(e) => {
                  setRecipientName(e.target.value);
                  setFeedback('');
                  setCopied(false);
                }}
                placeholder="e.g., Aarav or Sharma Family"
                className="min-h-[44px] w-full rounded-xl border border-white/16 bg-white/6 px-3.5 py-2.5 text-sm text-white placeholder:text-stone-400 focus:border-transparent focus:outline-2 focus:outline-[var(--accent)]"
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="greeting-message"
                className="mb-1.5 block text-xs font-medium text-stone-300"
              >
                Message
              </label>
              <textarea
                id="greeting-message"
                maxLength={190}
                rows={3}
                value={greetingMessage}
                onChange={(e) => {
                  setGreetingMessage(e.target.value);
                  setFeedback('');
                  setCopied(false);
                }}
                placeholder="Write your custom message..."
                className="w-full resize-y rounded-xl border border-white/16 bg-white/6 px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder:text-stone-400 focus:border-transparent focus:outline-2 focus:outline-[var(--accent)]"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-bold whitespace-nowrap text-zinc-950 transition-transform duration-150 hover:brightness-105 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Share Link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-white/12 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-white/18 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {feedback ? (
              <p
                role="status"
                className="mt-3 text-xs break-all text-emerald-300"
              >
                {feedback}
              </p>
            ) : (
              <p className="mt-3 text-xs text-stone-400">
                Customize the greeting and copy a shareable link with your message preserved.
              </p>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
