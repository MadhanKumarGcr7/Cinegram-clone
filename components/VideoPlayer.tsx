'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, SkipForward, SkipBack, Maximize, Minimize, Settings } from 'lucide-react';

interface VideoPlayerProps {
  posterUrl?: string;
  title: string;
  videoUrl?: string;
  autoPlay?: boolean;
}

function formatTime(seconds: number): string {
  if (isNaN(seconds)) return '0:00';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function VideoPlayer({ posterUrl, title, videoUrl, autoPlay = false }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const hideControlsTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [hasError, setHasError] = useState(false);

  const hasVideo = !!videoUrl && !hasError;

  // ── Playback helpers ──────────────────────────────────────────────────────
  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setIsPlaying(true); }
    else          { v.pause(); setIsPlaying(false); }
  }, []);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  }, []);

  const handleVolumeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    const v = videoRef.current;
    if (!v) return;
    v.volume = val;
    setVolume(val);
    setIsMuted(val === 0);
  }, []);

  const skip = useCallback((secs: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.min(Math.max(0, v.currentTime + secs), v.duration);
  }, []);

  const handleProgressClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const bar = progressRef.current;
    const v = videoRef.current;
    if (!bar || !v) return;
    const rect = bar.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    v.currentTime = ratio * v.duration;
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  // ── Auto-hide controls ────────────────────────────────────────────────────
  const resetHideTimer = useCallback(() => {
    setShowControls(true);
    if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
    hideControlsTimer.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  }, [isPlaying]);

  useEffect(() => {
    return () => { if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current); };
  }, []);

  useEffect(() => {
    if (autoPlay && videoRef.current && hasVideo) {
      videoRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.error("Auto-play failed:", err);
        });
    }
  }, [autoPlay, videoUrl, hasVideo]);

  // ── Video events ──────────────────────────────────────────────────────────
  const onTimeUpdate = () => setCurrentTime(videoRef.current?.currentTime ?? 0);
  const onLoadedMetadata = () => setDuration(videoRef.current?.duration ?? 0);
  const onEnded = () => setIsPlaying(false);
  const onError = () => setHasError(true);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  // ── If no real video, show the existing mock UI ───────────────────────────
  if (!hasVideo) {
    return (
      <div className="relative aspect-video w-full bg-black rounded-xl overflow-hidden shadow-2xl shadow-black/50 group border border-zinc-900">
        {posterUrl && (
          <img src={posterUrl} alt={title} className="w-full h-full object-cover opacity-60" />
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="bg-black/50 hover:bg-[#e50914]/90 p-6 rounded-full text-white backdrop-blur-md transition-all duration-300 transform hover:scale-110 shadow-2xl">
            <Play className="h-12 w-12 fill-current ml-2" />
          </div>
          <p className="text-zinc-400 text-sm mt-2">
            Drop a video file at <code className="text-zinc-300 bg-zinc-800 px-1.5 py-0.5 rounded text-xs">public/videos/movie-{'{id}'}.mp4</code> to enable playback
          </p>
        </div>
        <div className="absolute top-4 left-6 right-6 flex items-start justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h2 className="text-white text-xl md:text-2xl font-bold bg-black/40 px-3 py-1 rounded backdrop-blur-md shadow-sm line-clamp-1">{title}</h2>
        </div>
      </div>
    );
  }

  // ── Real video player ─────────────────────────────────────────────────────
  return (
    <div
      ref={containerRef}
      className="relative aspect-video w-full bg-black rounded-xl overflow-hidden shadow-2xl shadow-black/50 border border-zinc-900 cursor-none"
      onMouseMove={resetHideTimer}
      onMouseLeave={() => { if (isPlaying) setShowControls(false); }}
      style={{ cursor: showControls ? 'default' : 'none' }}
    >
      {/* Actual <video> element */}
      <video
        ref={videoRef}
        src={videoUrl}
        poster={posterUrl}
        className="w-full h-full object-contain bg-black"
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={onEnded}
        onError={onError}
        onClick={togglePlay}
        playsInline
      />

      {/* Click-to-play overlay (large center icon when paused) */}
      {!isPlaying && (
        <div
          className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity duration-200"
          onClick={togglePlay}
        >
          <div className="bg-black/60 hover:bg-[#e50914]/90 p-6 rounded-full text-white backdrop-blur-md transition-all duration-300 transform hover:scale-110 shadow-2xl">
            <Play className="h-12 w-12 fill-current ml-2" />
          </div>
        </div>
      )}

      {/* Controls overlay */}
      <div
        className={`absolute inset-0 flex flex-col justify-between transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        {/* Top bar – title */}
        <div className="px-5 pt-4 bg-gradient-to-b from-black/80 to-transparent">
          <h2 className="text-white text-lg md:text-2xl font-bold drop-shadow line-clamp-1">{title}</h2>
        </div>

        {/* Bottom bar – controls */}
        <div className="px-5 pb-4 pt-8 bg-gradient-to-t from-black/90 to-transparent">
          {/* Progress bar */}
          <div
            ref={progressRef}
            className="w-full h-1.5 bg-zinc-600 rounded-full mb-4 cursor-pointer group/bar relative"
            onClick={handleProgressClick}
          >
            <div
              className="h-full bg-[#e50914] rounded-full relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow scale-0 group-hover/bar:scale-100 transition-transform" />
            </div>
          </div>

          {/* Buttons row */}
          <div className="flex items-center justify-between text-white">
            {/* Left controls */}
            <div className="flex items-center gap-4">
              <button onClick={() => skip(-10)} className="hover:text-[#e50914] transition focus:outline-none" title="Rewind 10s">
                <SkipBack className="w-5 h-5" />
              </button>

              <button onClick={togglePlay} className="hover:text-[#e50914] transition focus:outline-none" title={isPlaying ? 'Pause' : 'Play'}>
                {isPlaying
                  ? <Pause className="w-6 h-6 fill-current" />
                  : <Play className="w-6 h-6 fill-current ml-0.5" />
                }
              </button>

              <button onClick={() => skip(10)} className="hover:text-[#e50914] transition focus:outline-none" title="Forward 10s">
                <SkipForward className="w-5 h-5" />
              </button>

              {/* Volume */}
              <div className="flex items-center gap-2 group/vol">
                <button onClick={toggleMute} className="hover:text-[#e50914] transition focus:outline-none">
                  {isMuted || volume === 0
                    ? <VolumeX className="w-5 h-5" />
                    : <Volume2 className="w-5 h-5" />
                  }
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-0 group-hover/vol:w-20 overflow-hidden transition-all duration-300 accent-[#e50914] cursor-pointer"
                />
              </div>

              {/* Time */}
              <span className="text-sm font-medium tracking-wide hidden sm:block text-zinc-300">
                {formatTime(currentTime)}
                <span className="text-zinc-500 mx-1">/</span>
                {formatTime(duration)}
              </span>
            </div>

            {/* Right controls */}
            <div className="flex items-center gap-4">
              <button className="hover:text-[#e50914] transition focus:outline-none" title="Settings">
                <Settings className="w-5 h-5" />
              </button>
              <button onClick={toggleFullscreen} className="hover:text-[#e50914] transition focus:outline-none" title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}>
                {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
