import React from 'react';
import { Song } from '../types';
import { Play, Pause, SkipBack, SkipForward, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface MusicPlayerProps {
  currentSong: Song;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  volume: number;
  onVolumeChange: (vol: number) => void;
  errorMessage?: string | null;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  currentSong,
  isPlaying,
  onTogglePlay,
  onPrev,
  onNext,
  currentTime,
  duration,
  onSeek,
  volume,
  onVolumeChange,
  errorMessage,
}) => {
  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <motion.div
      id="floating-music-player"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-xl mx-auto rounded-2xl bg-[#14120f]/90 border border-white/10 backdrop-blur-xl p-3.5 sm:p-4 text-[#f6f1e7] shadow-2xl relative"
    >
      <div className="flex flex-col gap-2.5">
        {/* Error notification banner if any */}
        {errorMessage && (
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#8a4b38]/40 border border-[#8a4b38]/50 text-[11px] text-[#f6f1e7] animate-pulse">
            <AlertCircle className="w-3.5 h-3.5 text-[#c97a56] flex-shrink-0" />
            <span className="truncate">{errorMessage}</span>
          </div>
        )}

        {/* Upper Row: Artwork, Song & Movie Info, Controls */}
        <div className="flex items-center justify-between gap-3">
          {/* Left: Artwork + Track Details */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-white/10 bg-[#0d0c0a]">
              <img
                src={currentSong.artwork}
                alt={currentSong.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="min-w-0">
              <h4 className="font-sans font-semibold text-sm sm:text-base text-[#f6f1e7] truncate">
                {currentSong.title}
              </h4>
              <p className="text-xs text-[#9c9488] truncate">
                <span className="text-[#e8dec8]">{currentSong.movie}</span> · {currentSong.year}
              </p>
            </div>
          </div>

          {/* Right: Playback Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <button
              id="player-prev-btn"
              onClick={onPrev}
              className="p-2 rounded-full text-[#9c9488] hover:text-[#f6f1e7] hover:bg-white/5 transition-colors focus:outline-none"
              aria-label="Previous track"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              id="player-play-toggle-btn"
              onClick={onTogglePlay}
              className="w-10 h-10 rounded-full bg-[#c97a56] hover:bg-[#b86946] text-white flex items-center justify-center shadow-md transition-transform hover:scale-105 active:scale-95 focus:outline-none"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>

            <button
              id="player-next-btn"
              onClick={onNext}
              className="p-2 rounded-full text-[#9c9488] hover:text-[#f6f1e7] hover:bg-white/5 transition-colors focus:outline-none"
              aria-label="Next track"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Lower Row: Sleek Progress Scrubber */}
        <div className="space-y-1">
          <div
            id="player-scrubber-track"
            className="group relative w-full h-1.5 bg-white/10 hover:h-2 rounded-full cursor-pointer transition-all overflow-hidden"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const ratio = Math.max(0, Math.min(1, clickX / rect.width));
              onSeek(ratio * duration);
            }}
          >
            <div
              className="h-full bg-[#c97a56] rounded-full transition-all duration-100 relative"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#9c9488] font-sans px-0.5">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
