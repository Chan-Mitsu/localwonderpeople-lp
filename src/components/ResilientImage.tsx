import { useState, type SyntheticEvent } from 'react';
import { Radio } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

const preventSaveAction = (event: SyntheticEvent) => {
  event.preventDefault();
};

export function ResilientImage({
  src,
  alt,
  width,
  height,
  className = '',
  loading = 'eager',
  decoding = 'async',
  fetchPriority = 'auto',
  fallbackTitle = '画像を読み込めませんでした',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0E1729] via-[#0B1220] to-[#1A1320] p-8 text-center text-[#C6CDD8] ${className}`}
      >
        <Radio className="h-8 w-8 text-[#C9A45C]" aria-hidden="true" />
        <p className="font-display-jp text-sm tracking-wide text-[#F4F0E8]">{fallbackTitle}</p>
        <p className="max-w-xs text-xs leading-relaxed text-[#9BA5B4]">{alt}</p>
      </div>
    );
  }

  return (
    <div
      className="protected-media relative select-none"
      onContextMenu={preventSaveAction}
      onDragStart={preventSaveAction}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        draggable={false}
        onContextMenu={preventSaveAction}
        onDragStart={preventSaveAction}
        onError={() => setHasError(true)}
        className={`protected-media pointer-events-none select-none ${className}`}
      />
      <div
        aria-hidden="true"
        className="protected-media absolute inset-0 z-10 select-none bg-transparent"
        onContextMenu={preventSaveAction}
        onDragStart={preventSaveAction}
      />
    </div>
  );
}
