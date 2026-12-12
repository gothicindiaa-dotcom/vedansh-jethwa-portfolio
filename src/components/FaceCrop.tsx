import { useState } from 'react';

interface FaceCropProps {
  alt: string;
  loading?: 'lazy' | 'eager';
  eager?: boolean;
  className?: string;
}

export function FaceCrop({ alt, loading, eager = false, className = '' }: FaceCropProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`face-crop ${className}`}>
      {failed ? (
        <span className="face-crop-fallback" aria-hidden="true" />
      ) : (
        <img
          src="/images/me-lifestyle.png"
          alt={alt}
          {...(loading ? { loading } : {})}
          {...(!eager ? { decoding: 'async' as const } : {})}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
