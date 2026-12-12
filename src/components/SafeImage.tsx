import { useState, type ImgHTMLAttributes } from 'react';

type SafeImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'onError'>;

export function SafeImage({ className = '', alt = '', ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) return <span className={`image-fallback ${className}`} aria-hidden="true" />;

  return <img {...props} alt={alt} className={className} onError={() => setFailed(true)} />;
}
