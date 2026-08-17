import React from 'react';
import { Song, Playlist } from '../types';
import { MusicPlayer } from './MusicPlayer';
import { CategorySwitcher } from './CategorySwitcher';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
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
  categories: Playlist[];
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
  errorMessage?: string | null;
}

export const Hero: React.FC<HeroProps> = ({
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
  categories,
  activeCategoryId,
  onSelectCategory,
  errorMessage,
}) => {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0c0a08]"
    >
      {/* Background Image: Nostalgic Telugu Neighborhood Lane */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <img
            src="https://res.cloudinary.com/dcleh8vt3/image/upload/telugu_nostalgia_sco51c.jpg"
            alt="Telugu 2000s neighborhood street nostalgia"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center brightness-[0.75] contrast-[1.05] saturate-[0.9]"
          />
          {/* Subtle cinematic gradient overlays - keeping atmosphere dominant */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a08] via-transparent to-black/40" />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Delicate film grain overlay */}
        <div className="absolute inset-0 film-grain pointer-events-none opacity-30 mix-blend-overlay" />
      </div>

      {/* Top Spacer for Navbar */}
      <div className="h-24 sm:h-28" />

      {/* Center: Brand Typography */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 w-full text-center my-auto py-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 sm:space-y-4"
        >
          {/* Large "00s లో" Brand */}
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <span className="font-serif-title font-bold text-6xl sm:text-8xl md:text-9xl text-[#f6f1e7] tracking-tight drop-shadow-lg">
              00s
            </span>
            <span className="font-telugu text-6xl sm:text-8xl md:text-9xl text-[#c97a56] font-bold drop-shadow-lg">
              లో
            </span>
          </div>

          {/* Small "TELUGU · 2000 — 2018" */}
          <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#e8dec8]/85 font-sans font-medium">
            TELUGU · 2000 — 2018
          </p>

          {/* One short line: "Songs you grew up with." */}
          <p className="font-serif-title italic text-base sm:text-xl text-[#f6f1e7]/90 max-w-md mx-auto pt-1">
            Songs you grew up with.
          </p>
        </motion.div>
      </div>

      {/* Bottom: Compact Category Switcher, Floating Music Player & PLAYLISTS CTA */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 pb-8 sm:pb-12 w-full space-y-4 sm:space-y-5">
        {/* Category Switcher */}
        <CategorySwitcher
          categories={categories}
          activeCategoryId={activeCategoryId}
          onSelectCategory={onSelectCategory}
        />

        {/* Music Player */}
        <MusicPlayer
          currentSong={currentSong}
          isPlaying={isPlaying}
          onTogglePlay={onTogglePlay}
          onPrev={onPrev}
          onNext={onNext}
          currentTime={currentTime}
          duration={duration}
          onSeek={onSeek}
          volume={volume}
          onVolumeChange={onVolumeChange}
          errorMessage={errorMessage}
        />

        {/* Simple PLAYLISTS CTA Button */}
        <div className="flex justify-center pt-2">
          <Link
            to="/playlists"
            id="home-playlists-cta-btn"
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#14120f]/80 hover:bg-[#c97a56] border border-white/10 hover:border-[#c97a56] text-[#e8dec8] hover:text-[#f6f1e7] text-xs font-sans font-medium tracking-widest uppercase transition-all duration-300 backdrop-blur-md shadow-lg active:scale-95"
          >
            <span>Playlists</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
