import { useState, type ImgHTMLAttributes } from 'react';

interface SafeImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'onError'> {
  fallbackSrc?: string;
  fallbackLabel?: string;
}

export function SafeImage({ fallbackSrc, fallbackLabel = 'VJ', className = '', alt = '', ...props }: SafeImageProps) {
  const [stage, setStage] = useState(0);

  if (stage === 1 && fallbackSrc) {
    return <img {...props} src={fallbackSrc} alt={alt} className={className} onError={() => setStage(2)} />;
  }

  if (stage === 2 || (stage === 1 && !fallbackSrc)) {
    return <span className={`image-fallback ${className}`} aria-label={alt || fallbackLabel}>{fallbackLabel}</span>;
  }

  return <img {...props} alt={alt} className={className} onError={() => setStage(1)} />;
}
