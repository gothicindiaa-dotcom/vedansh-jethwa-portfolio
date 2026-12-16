import { Maximize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { type ChangeEvent, type MouseEvent, useEffect, useRef, useState } from 'react';
import type { Project } from '@/data/content';

interface VideoPlayerProps {
  project: Project;
  autoPlay?: boolean;
  muted?: boolean;
  showControls?: boolean;
  tapToToggle?: boolean;
  fit?: 'cover' | 'contain';
  preload?: 'auto' | 'metadata';
  reportRatio?: (ratio: number) => void;
  thumbnailBackdrop?: boolean;
  className?: string;
}

function getEmbedUrl(project: Project): string | null {
  if (project.source === 'youtube') {
    const videoId = project.src.split('v=')[1]?.split('&')[0] ?? project.src.split('/').pop();
    return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0&modestbranding=1` : null;
  }
  if (project.source === 'vimeo') {
    const videoId = project.src.split('/').pop();
    return videoId ? `https://player.vimeo.com/video/${videoId}?autoplay=1&title=0&byline=0` : null;
  }
  return null;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return '00:00';
  const total = Math.floor(seconds);
  const minutes = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function VideoPlayer({ project, autoPlay = false, muted = true, showControls = true, tapToToggle = false, fit = 'cover', preload = 'auto', reportRatio, thumbnailBackdrop = false, className = '' }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLInputElement>(null);
  const timeLabelRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef(0);
  const lastTickRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(muted);
  const [duration, setDuration] = useState(0);
  const [playRejected, setPlayRejected] = useState(false);
  const [videoBroken, setVideoBroken] = useState(false);
  const [fallbackFullscreen, setFallbackFullscreen] = useState(false);
  const embedUrl = getEmbedUrl(project);

  useEffect(() => {
    setVideoBroken(false);
    setPlayRejected(false);
  }, [project.src]);

  useEffect(() => {
    if (videoBroken || embedUrl) return;
    const video = videoRef.current;
    if (!video) return;
    const markLoaded = () => window.clearTimeout(timer);
    const timer = window.setTimeout(() => {
      if (video.readyState < 1) setVideoBroken(true);
    }, 8000);
    video.addEventListener('loadeddata', markLoaded, { once: true });
    video.addEventListener('playing', markLoaded, { once: true });
    return () => {
      window.clearTimeout(timer);
      video.removeEventListener('loadeddata', markLoaded);
      video.removeEventListener('playing', markLoaded);
    };
  }, [videoBroken, embedUrl, project.src]);

  useEffect(() => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const tick = (time: number) => {
      if (time - lastTickRef.current >= 250) {
        lastTickRef.current = time;
        if (progressBarRef.current && video.duration) {
          progressBarRef.current.value = String((video.currentTime / video.duration) * 100);
        }
        if (timeLabelRef.current && video.duration) {
          timeLabelRef.current.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    video.muted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    if (autoPlay) {
      video.play().then(() => setPlayRejected(false)).catch(() => setPlayRejected(true));
    } else {
      video.pause();
    }
  }, [autoPlay, muted]);

  const togglePlayback = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      void videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleSurfaceClick = (event: MouseEvent<HTMLDivElement>) => {
    if (tapToToggle && event.target === videoRef.current) {
      if (videoRef.current?.paused) attemptPlay();
      else videoRef.current?.pause();
    }
  };

  const attemptPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.play().then(() => setPlayRejected(false)).catch(() => setPlayRejected(true));
  };

  const handleVideoError = () => {
    const code = videoRef.current?.error?.code;
    if (code === 1) return;
    setVideoBroken(true);
  };

  const handleProgress = () => {
    if (!videoRef.current) return;
    if (videoRef.current.duration) setDuration(videoRef.current.duration);
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video && video.videoWidth && video.videoHeight) reportRatio?.(video.videoWidth / video.videoHeight);
  };

  const seek = (event: ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = (Number(event.target.value) / 100) * videoRef.current.duration;
    }
  };

  const toggleFullscreen = () => {
    const frame = frameRef.current;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
      return;
    }
    if (frame?.requestFullscreen) {
      frame.requestFullscreen().catch(() => setFallbackFullscreen(true));
      return;
    }
    const webkitFrame = frame as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null;
    if (typeof webkitFrame?.webkitRequestFullscreen === 'function') {
      webkitFrame.webkitRequestFullscreen();
      return;
    }
    type WebkitVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    const webkitVideo = videoRef.current as WebkitVideo | null;
    if (typeof webkitVideo?.webkitEnterFullscreen === 'function') {
      webkitVideo.webkitEnterFullscreen();
      return;
    }
    setFallbackFullscreen(true);
  };

  if (embedUrl) {
    return (
      <div className={`video-frame ${className}`}>
        <iframe
          src={embedUrl}
          title={project.title}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (videoBroken) {
    return (
      <div className={`video-frame ${className}`}>
        <div className="video-unsupported">
          <img src={project.thumbnail} alt="" />
          <span>Video unavailable</span>
          <a href={project.src} target="_blank" rel="noreferrer">Open video in a new tab</a>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={frameRef}
      className={`video-frame group ${className} ${fallbackFullscreen ? 'video-fs-fallback' : ''}`}
      style={thumbnailBackdrop ? { backgroundImage: `url("${project.thumbnail}")` } : undefined}
      onClick={handleSurfaceClick}
    >
      <video
        ref={videoRef}
        poster={project.thumbnail}
        muted={isMuted}
        autoPlay={autoPlay}
        loop
        playsInline
        preload={preload}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleProgress}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={handleVideoError}
        className={`absolute inset-0 h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
      >
        <source src={project.src} type="video/mp4" onError={() => setVideoBroken(true)} />
      </video>
      {playRejected && !isPlaying && (
        <button type="button" aria-label="Play video" className="video-big-play" onClick={(event) => { event.stopPropagation(); attemptPlay(); }}>
          <Play size={26} fill="currentColor" />
        </button>
      )}
      {fallbackFullscreen && (
        <button type="button" aria-label="Exit fullscreen" className="video-fs-close" onClick={() => setFallbackFullscreen(false)}>
          <X size={22} />
        </button>
      )}
      {showControls && (
        <div className="video-controls absolute inset-x-0 bottom-0 z-10 px-4 pb-4 pt-12">
          <input ref={progressBarRef} aria-label="Video progress" type="range" min="0" max="100" defaultValue="0" onChange={seek} className="video-range mb-3 w-full" />
          <div className="flex items-center gap-3 text-white">
            <button type="button" aria-label={isPlaying ? 'Pause video' : 'Play video'} onClick={togglePlayback} className="control-button glass">
              {isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
            </button>
            <button type="button" aria-label={isMuted ? 'Unmute video' : 'Mute video'} onClick={() => setIsMuted((value) => !value)} className="control-button glass">
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
            <span ref={timeLabelRef} className="video-time">00:00 / {formatTime(duration)}</span>
            <span className="video-title ml-auto text-[10px] uppercase tracking-[0.25em] text-white/60">{project.title}</span>
            <button type="button" aria-label="Fullscreen video" onClick={toggleFullscreen} className="control-button control-fullscreen glass">
              <Maximize2 size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
