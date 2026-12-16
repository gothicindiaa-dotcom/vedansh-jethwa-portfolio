import { ArrowLeft, ArrowRight, ExternalLink, Image as ImageIcon, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type TouchEvent as ReactTouchEvent } from 'react';
import { SafeImage } from '@/components/SafeImage';
import { VideoPlayer } from '@/components/VideoPlayer';
import type { PhotoAsset } from '@/data/photos';
import type { Project } from '@/data/content';

type LightboxItem = Project | PhotoAsset;

interface VideoLightboxProps {
  item: LightboxItem | null;
  items: LightboxItem[];
  onClose: () => void;
  onChange: (item: LightboxItem) => void;
}

function isPhotoItem(item: LightboxItem): item is PhotoAsset {
  return 'kind' in item && item.kind === 'photo';
}

function distanceBetween(first: { x: number; y: number }, second: { x: number; y: number }) {
  return Math.hypot(second.x - first.x, second.y - first.y);
}

export function VideoLightbox({ item, items, onClose, onChange }: VideoLightboxProps) {
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [photoFailed, setPhotoFailed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchStart = useRef<{ distance: number; zoom: number } | null>(null);
  const dragStart = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const lastTap = useRef(0);

  const changeActiveItem = (index: number) => {
    if (!items.length) return;
    const nextIndex = (index + items.length) % items.length;
    document.querySelectorAll<HTMLVideoElement>('.lightbox-backdrop video').forEach((video) => video.pause());
    setActiveIndex(nextIndex);
    onChange(items[nextIndex]);
  };

  useEffect(() => {
    if (!item) return;
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setPhotoFailed(false);
    document.documentElement.classList.add('lightbox-open');
    window.dispatchEvent(new Event('portfolio-lightbox-open'));
    return () => {
      document.documentElement.classList.remove('lightbox-open');
      window.dispatchEvent(new Event('portfolio-lightbox-close'));
    };
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const index = items.findIndex((entry) => entry.id === item.id);
    setActiveIndex(index >= 0 ? index : 0);
  }, [item, items]);

  useEffect(() => {
    if (!item || isPhotoItem(item) || item.type !== 'video') return;
    const videos = document.querySelectorAll('video');
    videos.forEach((video) => {
      if (!video.closest('.lightbox-backdrop') && !video.paused) video.pause();
    });
  }, [item]);

  useEffect(() => {
    if (!item || !isPhotoItem(item) || items.length < 2) return;
    const currentIndex = items.findIndex((entry) => entry.id === item.id);
    const previous = items[(currentIndex - 1 + items.length) % items.length];
    const next = items[(currentIndex + 1) % items.length];
    [previous, next].forEach((entry) => {
      if (isPhotoItem(entry)) {
        const image = new Image();
        image.src = entry.src;
      }
    });
  }, [item, items]);

  useEffect(() => {
    if (!item) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') changeActiveItem(activeIndex - 1);
      if (event.key === 'ArrowRight') changeActiveItem(activeIndex + 1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, items, onClose, onChange, activeIndex]);

  if (!item) return null;
  const currentIndex = items.findIndex((entry) => entry.id === item.id);
  const navigationIndex = currentIndex >= 0 ? currentIndex : activeIndex;
  const counter = `${String(navigationIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  const photoItem = isPhotoItem(item);

  const handleTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };
  const handleTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (!touchStart.current || zoom > 1) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(deltaY) > Math.abs(deltaX) && deltaY > 50) onClose();
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) changeActiveItem(navigationIndex + (deltaX > 0 ? -1 : 1));
  };

  const toggleZoom = () => {
    setZoom((value) => {
      const nextZoom = value > 1 ? 1 : 2;
      if (nextZoom === 1) setPan({ x: 0, y: 0 });
      return nextZoom;
    });
  };

  const handlePhotoPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2) {
      const [first, second] = Array.from(pointers.current.values());
      pinchStart.current = { distance: distanceBetween(first, second), zoom };
      dragStart.current = null;
      return;
    }
    if (event.pointerType === 'mouse' && zoom > 1) {
      dragStart.current = { x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y };
    }
  };

  const handlePhotoPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const previousPointer = pointers.current.get(event.pointerId);
    if (!previousPointer) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2 && pinchStart.current) {
      const [first, second] = Array.from(pointers.current.values());
      const scale = distanceBetween(first, second) / pinchStart.current.distance;
      setZoom(Math.min(4, Math.max(1, pinchStart.current.zoom * scale)));
      return;
    }
    if (dragStart.current) {
      setPan({ x: dragStart.current.panX + event.clientX - dragStart.current.x, y: dragStart.current.panY + event.clientY - dragStart.current.y });
    }
  };

  const handlePhotoPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(event.pointerId);
    if (pointers.current.size < 2) pinchStart.current = null;
    if (dragStart.current) dragStart.current = null;
    if (event.pointerType === 'mouse') {
      const moved = Math.abs(pan.x) > 3 || Math.abs(pan.y) > 3;
      if (!moved) toggleZoom();
      return;
    }
    if (event.pointerType === 'touch') {
      const now = Date.now();
      if (now - lastTap.current < 320) toggleZoom();
      lastTap.current = now;
    }
  };

  return (
    <AnimatePresence>
      {item && <motion.div
        className="lightbox-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        role="dialog"
        aria-modal="true"
        aria-label={`${photoItem ? 'Photo' : item.title} preview`}
        onClick={onClose}
      >
        <button type="button" aria-label="Close preview" onClick={onClose} className="icon-button glass lightbox-close"><X size={20} /></button>
        <motion.div
          key={item.id}
          className={`lightbox-content ${!photoItem && item.orientation === 'portrait' ? 'lightbox-portrait' : ''} ${photoItem ? 'lightbox-photo-content' : ''}`}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={(event) => event.stopPropagation()}
        >
          <div className={`lightbox-media ${photoItem ? 'lightbox-photo-media' : ''} ${!photoItem && item.type === 'video' ? 'lightbox-video-area' : ''}`}>
            {photoItem ? (
              photoFailed ? <span className="photo-error-tile lightbox-photo-error"><ImageIcon size={20} aria-hidden="true" /></span> : (
                <div className="lightbox-photo-stage" onPointerDown={handlePhotoPointerDown} onPointerMove={handlePhotoPointerMove} onPointerUp={handlePhotoPointerUp} onPointerCancel={handlePhotoPointerUp}>
                  <img className="lightbox-photo" src={item.src} alt={item.alt} draggable="false" onError={() => setPhotoFailed(true)} style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})` }} />
                </div>
              )
            ) : (
              item.type === 'video' ? <VideoPlayer key={item.id} project={item} autoPlay muted showControls tapToToggle fit="contain" preload="auto" /> : <SafeImage src={item.src} fallbackSrc={item.thumbnail} alt={item.alt} className="lightbox-image" />
            )}
          </div>
          <div className="lightbox-info"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="lightbox-navigation" aria-label="Video navigation">
              <button type="button" aria-label="Previous video" className="lightbox-nav-button glass" onClick={() => changeActiveItem(navigationIndex - 1)}><ArrowLeft size={18} /></button>
              <span className="lightbox-counter">{counter}</span>
              <button type="button" aria-label="Next video" className="lightbox-nav-button glass" onClick={() => changeActiveItem(navigationIndex + 1)}><ArrowRight size={18} /></button>
            </div>
            {photoItem ? (
              <>
                <span className="chip glass">PHOTOGRAPHY</span>
                {item.caption?.title && <h2 className="lightbox-title">{item.caption.title}</h2>}
                {item.caption?.client && <p className="lightbox-client">{item.caption.client}</p>}
                {item.caption?.year && <p className="lightbox-desc">{item.caption.year}</p>}
              </>
            ) : (
              <>
                <span className="chip glass">{item.category.toUpperCase()} · {item.year}</span>
                <h2 className="lightbox-title">{item.title}</h2>
                <p className="lightbox-client">{item.client}</p>
                <p className="lightbox-desc">{item.description}</p>
                {item.link && !item.link.includes('[') && <a className="chip glass lightbox-link" href={item.link} target="_blank" rel="noreferrer">View original <ExternalLink size={13} /></a>}
              </>
            )}
          </div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  );
}
