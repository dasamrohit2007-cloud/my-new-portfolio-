import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackClassName?: string;
  draggable?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackClassName = '',
  draggable = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F7F4F1] to-[#EBE7E2] text-[#47464B] p-4 text-center ${fallbackClassName || className}`}
      >
        <ImageOff className="w-6 h-6 mb-1.5 opacity-60" aria-hidden="true" />
        <span className="text-xs font-bold leading-snug">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      draggable={draggable}
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
