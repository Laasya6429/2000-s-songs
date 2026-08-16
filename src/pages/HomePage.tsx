import React from 'react';
import { Hero } from '../components/Hero';
import { Song, Category } from '../types';
import { Footer } from '../sections/Footer';

interface HomePageProps {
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
  categories: Category[];
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
  onOpenAbout?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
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
  onOpenAbout,
}) => {
  return (
    <div className="min-h-screen bg-[#0c0a08] text-[#f6f1e7] flex flex-col justify-between">
      {/* Pristine Hero Section (Maintained Exactly as it is with PLAYLISTS CTA) */}
      <main className="w-full">
        <Hero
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
          categories={categories}
          activeCategoryId={activeCategoryId}
          onSelectCategory={onSelectCategory}
        />
      </main>

      {/* Minimal Footer */}
      <Footer onOpenAbout={onOpenAbout} />
    </div>
  );
};
