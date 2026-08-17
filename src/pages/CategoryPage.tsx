import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PLAYLISTS, loveSongs, melodySongs, rainSongs, heartbreakSongs } from '../data/musicData';
import { Song } from '../types';
import { ArrowLeft } from 'lucide-react';
import { SongRow } from '../components/SongRow';
import { MusicPlayer } from '../components/MusicPlayer';
import { Footer } from '../sections/Footer';

interface CategoryPageProps {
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
  onPlaySong: (song: Song, categoryId: string) => void;
  onOpenAbout?: () => void;
  errorMessage?: string | null;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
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
  onPlaySong,
  onOpenAbout,
  errorMessage,
}) => {
  const { category } = useParams<{ category: string }>();
  const categoryId = category?.toLowerCase() || 'love';

  const categoryMeta =
    PLAYLISTS.find((c) => c.id === categoryId) || PLAYLISTS[0];

  const getSongsForCategory = (): Song[] => {
    switch (categoryId) {
      case 'love':
        return loveSongs;
      case 'melody':
        return melodySongs;
      case 'rain':
        return rainSongs;
      case 'heartbreak':
        return heartbreakSongs;
      default:
        return loveSongs;
    }
  };

  const songs = getSongsForCategory();

  return (
    <div className="min-h-screen bg-[#0c0a08] text-[#f6f1e7] flex flex-col justify-between pt-24 sm:pt-28">
      <main className="max-w-5xl mx-auto px-6 lg:px-12 w-full pb-32">
        {/* Navigation & Header */}
        <div className="mb-10 sm:mb-14 space-y-3">
          <Link
            to="/playlists"
            id="back-to-playlists-link"
            className="inline-flex items-center gap-1.5 text-xs text-[#9c9488] hover:text-[#e8dec8] transition-colors focus:outline-none"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Playlists</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-2 border-b border-white/5 pb-6">
            <div className="space-y-1">
              <div className="flex items-baseline gap-2.5">
                <h1 className="font-serif-title text-3xl sm:text-4xl text-[#f6f1e7] tracking-tight">
                  {categoryMeta.name}
                </h1>
                {categoryMeta.teluguName && (
                  <span className="font-telugu text-xl text-[#c97a56]">
                    {categoryMeta.teluguName}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-[#9c9488] font-sans">
                {categoryMeta.description}
              </p>
            </div>

            <span className="text-xs text-[#9c9488]/80 font-sans tracking-widest uppercase">
              {songs.length} songs
            </span>
          </div>
        </div>

        {/* Clean Song List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {songs.map((song) => (
            <SongRow
              key={song.id}
              song={song}
              isPlayingThis={isPlaying && song.id === currentSong.id}
              onPlay={() => onPlaySong(song, categoryId)}
            />
          ))}
        </div>
      </main>

      {/* Floating Bottom Music Player */}
      <div className="fixed bottom-4 left-0 right-0 z-40 px-6 pointer-events-none">
        <div className="max-w-xl mx-auto pointer-events-auto">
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
        </div>
      </div>

      <Footer onOpenAbout={onOpenAbout} />
    </div>
  );
};
