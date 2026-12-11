import { Image as ImageIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import type { PhotoAsset } from '@/data/photos';

interface PhotoSelectionProps {
  onSelect: (photo: PhotoAsset) => void;
}

interface PhotographyGalleryProps extends PhotoSelectionProps {
  photos: PhotoAsset[];
  collages: PhotoAsset[];
  visibleCount: number;
  onLoadMore: () => void;
}

function PhotoAssetImage({ photo, eager, className = '', onLoad }: { photo: PhotoAsset; eager: boolean; className?: string; onLoad?: (event: SyntheticEvent<HTMLImageElement>) => void }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);

  if (failed) {
    return <span className={`photo-error-tile ${className}`} aria-label="Photo unavailable"><ImageIcon size={18} aria-hidden="true" /></span>;
  }

  return (
    <>
      {!loaded && <span className="photo-skeleton" aria-hidden="true" />}
      <img
        className={`${className} ${loaded ? 'photo-image-loaded' : ''}`}
        src={photo.src}
        alt={photo.alt}
        width={dimensions?.width}
        height={dimensions?.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={(event) => { setDimensions({ width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight }); setLoaded(true); onLoad?.(event); }}
        onError={() => setFailed(true)}
      />
    </>
  );
}

function PhotoCard({ photo, index, onSelect }: PhotoSelectionProps & { photo: PhotoAsset; index: number }) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [inView, setInView] = useState(false);
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setInView(true);
      return;
    }
    const element = cardRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setInView(true);
      observer.disconnect();
    }, { rootMargin: '100px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <motion.button
      ref={cardRef}
      type="button"
      className={`photo-card ${inView ? 'is-visible' : ''}`}
      style={dimensions ? { aspectRatio: `${dimensions.width} / ${dimensions.height}` } : undefined}
      onClick={() => onSelect(photo)}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={inView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.45, delay: Math.min(index % 12, 5) * 0.04 }}
      aria-label={`Open ${photo.alt}`}
    >
      <PhotoAssetImage
        photo={photo}
        eager={index < 4}
        className="photo-card-image"
        onLoad={(event) => setDimensions({ width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight })}
      />
    </motion.button>
  );
}

export function PhotoCollageCard({ photo, onSelect, variant = 'gallery' }: PhotoSelectionProps & { photo: PhotoAsset; variant?: 'all' | 'gallery' }) {
  return (
    <motion.button
      type="button"
      className={`photo-collage-card ${variant === 'all' ? 'photo-collage-card-all' : ''}`}
      onClick={() => onSelect(photo)}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      aria-label={`Open ${photo.caption?.title ?? photo.alt}`}
    >
      <PhotoAssetImage photo={photo} eager className="photo-collage-image" />
      {photo.caption && (
        <span className="photo-collage-caption">
          <strong>{photo.caption.title}</strong>
          {photo.caption.client && <small>{photo.caption.client}</small>}
        </span>
      )}
    </motion.button>
  );
}

export function ViewAllPhotosCard({ count, onClick }: { count: number; onClick: () => void }) {
  return (
    <motion.button type="button" className="view-all-photos-card glass" onClick={onClick} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <ImageIcon size={22} aria-hidden="true" />
      <strong>VIEW ALL PHOTOS</strong>
      <span>{count > 0 ? `${count} PHOTOS` : 'OPEN GALLERY'}</span>
    </motion.button>
  );
}

export function PhotographyGallery({ photos, collages, visibleCount, onLoadMore, onSelect }: PhotographyGalleryProps) {
  return (
    <div className="photography-section">
      <div className="photography-heading">
        <div>
          <p className="label-line">PHOTOGRAPHY <span /></p>
          <p className="photography-count">{photos.length} PHOTOS</p>
        </div>
        <p className="photography-intro">Every photo speaks a new story.</p>
      </div>
      <div className="photography-collages">
        {collages.map((photo) => <PhotoCollageCard key={photo.id} photo={photo} onSelect={onSelect} />)}
      </div>
      <div className="photo-masonry">
        {photos.slice(0, visibleCount).map((photo, index) => <PhotoCard key={photo.id} photo={photo} index={index} onSelect={onSelect} />)}
      </div>
      {visibleCount < photos.length && <button type="button" className="load-more-photos glass" onClick={onLoadMore}>LOAD MORE</button>}
    </div>
  );
}
