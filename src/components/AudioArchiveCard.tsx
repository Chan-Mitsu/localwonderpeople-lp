import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Headphones, AlertCircle } from 'lucide-react';
import type { ArchiveEpisode } from '../data/content';

interface AudioArchiveCardProps {
  episode: ArchiveEpisode;
  isActive: boolean;
  onActivate: (episodeId: string) => void;
}

function formatDuration(totalSeconds: number): string {
  const safeSeconds = Math.floor(totalSeconds);
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;
  const paddedSec = String(seconds).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${paddedSec}`;
  }
  return `${minutes}:${paddedSec}`;
}

const EQ_HEIGHTS = [0.45, 0.85, 0.6, 1, 0.7, 0.9, 0.5];
const EQ_DELAYS = ['0s', '0.18s', '0.32s', '0.12s', '0.4s', '0.24s', '0.08s'];

export function AudioArchiveCard({ episode, isActive, onActivate }: AudioArchiveCardProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState<number | null>(null);
  const [hasError, setHasError] = useState(false);

  // Pause this player if another archive episode starts playing
  useEffect(() => {
    const audioEl = audioRef.current;
    if (!isActive && audioEl && !audioEl.paused) {
      audioEl.pause();
    }
  }, [isActive]);

  const handlePlay = () => {
    setHasError(false);
    onActivate(episode.id);
    setIsPlaying(true);
  };

  const handlePauseOrEnd = () => {
    setIsPlaying(false);
  };

  const handleLoadedMetadata = () => {
    const audioEl = audioRef.current;
    if (audioEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      setDuration(audioEl.duration);
    }
  };

  const handleError = () => {
    setIsPlaying(false);
    setHasError(true);
  };

  return (
    <article
      id={episode.anchorId}
      aria-labelledby={`${episode.anchorId}-title`}
      className={`scroll-mt-24 rounded-sm border bg-[#0E172A] p-6 transition-colors duration-200 sm:p-8 ${
        isPlaying
          ? 'border-[#C9A45C] shadow-[0_18px_48px_rgba(0,0,0,0.45)]'
          : 'border-[#263452] hover:border-[#C9A45C]/65'
      }`}
    >
      {/* Top quiet unboxed metadata line */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs tracking-[0.18em] text-[#E2C07A]">
          <Headphones className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
          <span className="font-display-en text-sm font-semibold tracking-[0.2em]">{episode.label}</span>
          <span className="text-[#5C6B84]" aria-hidden="true">
            ·
          </span>
          <span className="tracking-normal text-[#9BA5B4]">MP3音声</span>
        </div>

        {/* Genuine audio equalizer only animates while playing; real duration shown only after metadata loads */}
        <div className="flex items-center gap-3">
          {isPlaying && (
            <div className="flex h-4 items-end gap-[2.5px]" aria-label="再生中">
              {EQ_HEIGHTS.map((scale, index) => (
                <span
                  key={index}
                  className="eq-bar eq-bar-playing w-[2px] rounded-full bg-[#E2C07A]"
                  style={{
                    height: `${Math.round(scale * 16)}px`,
                    animationDelay: EQ_DELAYS[index],
                  }}
                />
              ))}
            </div>
          )}
          {duration !== null && (
            <span className="tabular-nums text-xs text-[#C6CDD8]">
              収録時間 {formatDuration(duration)}
            </span>
          )}
        </div>
      </div>

      {/* Episode Title */}
      <h3
        id={`${episode.anchorId}-title`}
        className="font-display-jp mt-4 text-xl font-semibold leading-snug text-[#F4F0E8] sm:text-2xl"
      >
        {episode.title}
      </h3>

      <p className="mt-2 text-xs tracking-wide text-[#9BA5B4]">
        ゆめのたね放送局『ローカル・ワンダー・ピープル』
      </p>

      {/* Player Surface */}
      <div className="mt-6 border-t border-[#222F4A]/80 pt-6">
        {hasError ? (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-sm border border-[#9E1F28]/60 bg-[#1B1117] p-4 text-sm text-[#F4F0E8]"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E06C75]" aria-hidden="true" />
              <p className="leading-relaxed">
                この環境では埋め込みプレイヤーで音声を読み込めませんでした。下のリンクから音声ファイルを直接開いてお聴きください。
              </p>
            </div>
            <a
              href={episode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#C9A45C] px-5 py-2.5 text-sm font-bold text-[#070B14] transition-colors hover:bg-[#E2C07A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C07A] sm:w-auto"
            >
              音声ファイルを直接開く
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <audio
              ref={audioRef}
              controls
              preload="none"
              aria-label={episode.title}
              className="radio-audio-control"
              onPlay={handlePlay}
              onPause={handlePauseOrEnd}
              onEnded={handlePauseOrEnd}
              onLoadedMetadata={handleLoadedMetadata}
              onError={handleError}
            >
              <source src={episode.url} type="audio/mpeg" onError={handleError} />
              お使いのブラウザは音声再生に対応していません。下のリンクから音声ファイルを開いてお聴きください。
            </audio>
          </div>
        )}

        {/* Required guide copy & direct link fallback */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#C6CDD8]">{episode.caption}</p>
          <a
            href={episode.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start whitespace-nowrap border-b border-[#C9A45C]/40 pb-0.5 text-xs font-medium text-[#E2C07A] transition-colors hover:border-[#E2C07A] hover:text-[#F4F0E8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C07A] sm:self-auto"
          >
            音声ファイルを直接開く
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
