import { useState } from 'react';
import { PORTRAIT_IMAGE_URL } from '../data/passport';
import { PortraitDotMatrix } from './DotMatrixGlyph';

interface PortraitPhotoProps {
  className?: string;
  /** CSS object-position value; Victoria Memorial portrait has Aniket's face around ~68% vertically */
  objectPosition?: string;
  alt?: string;
}

export function PortraitPhoto({
  className = '',
  objectPosition = '50% 68%',
  alt = 'Aniket Jain smiling in front of Victoria Memorial, Kolkata',
}: PortraitPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`flex items-center justify-center bg-[#EEF2FF] ${className}`}>
        <PortraitDotMatrix className="h-[85%] w-[85%]" />
      </div>
    );
  }

  return (
    <img
      src={PORTRAIT_IMAGE_URL}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`block h-full w-full object-cover ${className}`}
      style={{ objectPosition }}
      loading="eager"
      decoding="sync"
    />
  );
}
