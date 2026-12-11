import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { type ChangeEvent, type MouseEvent, useEffect, useRef, useState } from 'react';
import type { Project } from '@/data/content';

interface VideoPlayerProps {
  project: Project;
  autoPlay?: boolean;
  muted?: boolean;
  showControls?: boolean;
  tapToToggle?: boolean;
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

export function VideoPlayer({ project, autoPlay = false, muted = true, showControls = true, tapToToggle = false, className = '' }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(muted);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const embedUrl = getEmbedUrl(project);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted;
      if (autoPlay) {
        void videoRef.current.play().catch(() => undefined);
      } else {
        videoRef.current.pause();
      }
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
    if (tapToToggle && event.target === videoRef.current) togglePlayback();
  };

  const handleProgress = () => {
    if (!videoRef.current) return;
    if (videoRef.current.duration) {
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
      setDuration(videoRef.current.duration);
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const seek = (event: ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = (Number(event.target.value) / 100) * videoRef.current.duration;
      setProgress(Number(event.target.value));
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current?.requestFullscreen) void videoRef.current.requestFullscreen();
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
        <div className="video-vignette" />
      </div>
    );
  }

  return (
    <div className={`video-frame group ${className}`} onClick={handleSurfaceClick}>
      <video
        ref={videoRef}
        src={project.src}
        poster={project.thumbnail}
        muted={isMuted}
        autoPlay={autoPlay}
        loop
        playsInline
        preload="metadata"
        onTimeUpdate={handleProgress}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="video-vignette" />
      {showControls && (
        <div className="video-controls absolute inset-x-0 bottom-0 z-10 px-4 pb-4 pt-12">
          <input aria-label="Video progress" type="range" min="0" max="100" value={progress} onChange={seek} className="video-range mb-3 w-full" />
          <div className="flex items-center gap-3 text-white">
            <button type="button" aria-label={isPlaying ? 'Pause video' : 'Play video'} onClick={togglePlayback} className="control-button glass">
              {isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
            </button>
            <button type="button" aria-label={isMuted ? 'Unmute video' : 'Mute video'} onClick={() => setIsMuted((value) => !value)} className="control-button glass">
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
            <span className="video-time">{formatTime(currentTime)} / {formatTime(duration)}</span>
            <span className="ml-auto text-[10px] uppercase tracking-[0.25em] text-white/60">{project.title}</span>
            <button type="button" aria-label="Fullscreen video" onClick={toggleFullscreen} className="control-button glass">
              <Maximize2 size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
