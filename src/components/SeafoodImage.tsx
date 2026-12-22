import { useState } from 'react';
import { Fish } from 'lucide-react';

interface SeafoodImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SeafoodImage({ src, alt, className = '' }: SeafoodImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-slate-50 to-sky-100 text-blue-800 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Fish className="h-8 w-8 stroke-[1.75] opacity-80" />
        <span className="mt-1.5 text-xs font-semibold text-slate-700">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
