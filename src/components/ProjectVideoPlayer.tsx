import { useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { VideoShowcaseReel } from '../data/companyData';

interface ProjectVideoPlayerProps {
  reels: VideoShowcaseReel[];
}

export function ProjectVideoPlayer({ reels }: ProjectVideoPlayerProps) {
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 1.5>(1);
  const [isMuted, setIsMuted] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeReel = reels[activeReelIndex];
  const totalDuration = activeReel.durationSeconds;
  const frameDuration = totalDuration / activeReel.frames.length;
  const currentFrameIndex = Math.min(
    activeReel.frames.length - 1,
    Math.floor(elapsed / frameDuration)
  );
  const currentFrame = activeReel.frames[currentFrameIndex];
  const progressPercent = Math.min(100, (elapsed / totalDuration) * 100);

  useEffect(() => {
    if (!isPlaying) return;

    const intervalMs = 100;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + (intervalMs / 1000) * playbackSpeed;
        if (next >= totalDuration) {
          setIsPlaying(false);
          return totalDuration;
        }
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, playbackSpeed, totalDuration]);

  const handleSelectReel = (index: number) => {
    setActiveReelIndex(index);
    setElapsed(0);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (elapsed >= totalDuration) {
      setElapsed(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setElapsed(value);
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  const formatTime = (sec: number) => {
    const whole = Math.floor(sec);
    const mins = Math.floor(whole / 60);
    const rem = whole % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div
        ref={containerRef}
        className="lg:col-span-8 bg-[#0B1526] border border-slate-800 rounded-md overflow-hidden flex flex-col"
      >
        <div className="relative aspect-video bg-[#08101D] overflow-hidden">
          {activeReel.frames.map((frame, index) => {
            const isVisible = index === currentFrameIndex;
            return (
              <img
                key={`${activeReel.id}-${index}`}
                src={frame.image}
                alt={frame.caption}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                  isVisible ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
                }`}
              />
            );
          })}
          <div className="absolute inset-0 bg-gradient-to-t from-[#08101D]/90 via-[#08101D]/20 to-transparent pointer-events-none" />

          {!isPlaying && (
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={`Play ${activeReel.title} showcase`}
              className="absolute inset-0 m-auto h-16 w-16 flex items-center justify-center rounded-full bg-[#B48334] text-white hover:bg-[#C59B4F] transition-colors shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B4F] cursor-pointer"
            >
              <Play className="h-7 w-7 ml-0.5" aria-hidden="true" />
            </button>
          )}

          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 pointer-events-none">
            <div>
              <p className="text-xs font-medium text-[#D4B26F] mb-1">
                {activeReel.category} · Frame {currentFrameIndex + 1} of{' '}
                {activeReel.frames.length}
              </p>
              <p className="text-sm sm:text-base font-medium text-white">
                {currentFrame.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Working Player Controls */}
        <div className="bg-[#0F1E36] border-t border-slate-800 px-4 py-3 space-y-2.5">
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={totalDuration}
              step={0.1}
              value={elapsed}
              onChange={handleSeek}
              aria-label="Seek showcase timeline"
              className="w-full accent-[#C59B4F] h-1.5 bg-slate-700 rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pause showcase' : 'Play showcase'}
                className="inline-flex items-center justify-center h-9 w-9 rounded text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setElapsed(0);
                  setIsPlaying(true);
                }}
                aria-label="Restart showcase"
                className="inline-flex items-center justify-center h-9 w-9 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  handleSelectReel(
                    (activeReelIndex - 1 + reels.length) % reels.length
                  )
                }
                aria-label="Previous project reel"
                className="inline-flex items-center justify-center h-9 w-9 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <SkipBack className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  handleSelectReel((activeReelIndex + 1) % reels.length)
                }
                aria-label="Next project reel"
                className="inline-flex items-center justify-center h-9 w-9 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <SkipForward className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="font-mono tabular-nums text-xs text-slate-300 pl-1">
                {formatTime(elapsed)} / {formatTime(totalDuration)}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setPlaybackSpeed((s) => (s === 1 ? 1.5 : 1))
                }
                aria-label="Toggle playback speed"
                className="px-2.5 h-8 rounded text-xs font-mono tabular-nums text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
              >
                {playbackSpeed}x
              </button>

              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? 'Unmute audio indicator' : 'Mute audio indicator'}
                className="inline-flex items-center justify-center h-9 w-9 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Toggle fullscreen"
                className="inline-flex items-center justify-center h-9 w-9 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="sr-only" aria-live="polite">
            Playback progress: {Math.round(progressPercent)}%
          </div>
        </div>
      </div>

      {/* Reel Playlist */}
      <div className="lg:col-span-4 flex flex-col justify-between bg-white border border-slate-200 rounded-md p-6">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#0B1526] mb-1">
            Project Video Showcase
          </h3>
          <p className="text-sm text-slate-600 mb-5">
            Select a project reel below to inspect construction progress, interior finishing, and technical installations.
          </p>

          <div className="space-y-3">
            {reels.map((reel, idx) => {
              const selected = idx === activeReelIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => handleSelectReel(idx)}
                  className={`w-full text-left p-4 rounded border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0B1526] border-[#0B1526] text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-xs font-medium ${
                        selected ? 'text-[#D4B26F]' : 'text-[#9A6E26]'
                      }`}
                    >
                      {reel.category}
                    </span>
                    <span
                      className={`font-mono tabular-nums text-xs ${
                        selected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {formatTime(reel.durationSeconds)}
                    </span>
                  </div>
                  <p className="font-display text-base font-semibold mb-1">
                    {reel.title}
                  </p>
                  <p
                    className={`text-xs leading-relaxed ${
                      selected ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {reel.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-slate-200">
          <p className="text-xs text-slate-500 leading-relaxed">
            Use the timeline scrubber, playback speed toggle, or fullscreen view to examine each stage frame by frame.
          </p>
        </div>
      </div>
    </div>
  );
}
