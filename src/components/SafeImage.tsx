import { useState } from 'react';
import { Compass } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = 'center center',
  loading = 'eager',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#06325b] via-[#0a3f73] to-[#04223e] flex flex-col items-center justify-center p-8 text-center text-white/90"
      >
        <Compass className="w-8 h-8 mb-3 text-[#7bb8f5]" strokeWidth={1.25} aria-hidden="true" />
        <p className="font-serif text-lg max-w-xs leading-snug">{alt}</p>
        <span className="mt-2 font-mono text-[11px] tracking-wider text-white/60">
          Sisha Kalam Archive
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={{ objectPosition }}
    />
  );
}
