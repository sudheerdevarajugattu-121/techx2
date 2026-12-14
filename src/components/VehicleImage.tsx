import React, { useState } from 'react';

interface VehicleImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const VehicleImage: React.FC<VehicleImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-dark-surface-container-high via-dark-surface-container to-dark-surface-container-lowest flex flex-col items-center justify-center gap-2 p-4 text-center">
        <span className="material-symbols-outlined text-3xl text-dark-primary" aria-hidden="true">
          directions_car
        </span>
        {fallbackTitle && (
          <span className="font-label text-xs text-dark-on-surface-variant">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
