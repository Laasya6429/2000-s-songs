import React from 'react';
import { Hero } from '../components/Hero';
import { Song, Playlist } from '../types';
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
  categories: Playlist[];
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
  onOpenAbout?: () => void;
  errorMessage?: string | null;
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
  errorMessage,
}) => {
  return (
    <div className="min-h-screen bg-[#0c0a08] text-[#f6f1e7] flex flex-col justify-between">
      {/* Pristine Hero Section (Maintained with YouTube Playback & Playlists CTA) */}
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
          errorMessage={errorMessage}
        />
      </main>

      {/* Minimal Footer */}
      <Footer onOpenAbout={onOpenAbout} />
    </div>
  );
};
