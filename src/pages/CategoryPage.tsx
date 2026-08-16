import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { CATEGORIES, loveSongs, melodySongs, rainSongs, heartbreakSongs } from '../data/musicData';
import { Song } from '../types';
import { Play, ArrowLeft } from 'lucide-react';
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
}) => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();

  const categoryId = category?.toLowerCase() || 'love';

  const categoryMeta = CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0];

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
        <div className="mb-12 sm:mb-16 space-y-3">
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
                  {categoryMeta.label}
                </h1>
                <span className="font-telugu text-xl text-[#c97a56]">
                  {categoryMeta.teluguLabel}
                </span>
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
          {songs.map((song) => {
            const isPlayingThis = song.id === currentSong.id;

            return (
              <div
                key={song.id}
                id={`category-song-row-${song.id}`}
                onClick={() => onPlaySong(song, categoryId)}
                className={`group flex items-center justify-between p-3.5 sm:p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                  isPlayingThis
                    ? 'bg-[#1c1814] border-[#c97a56]'
                    : 'bg-[#14120f] border-white/5 hover:border-white/15 hover:bg-[#1a1714]'
                }`}
              >
                {/* Album Artwork + Song Title + Movie · Year + Singer */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-white/10 bg-[#0d0c0a]">
                    <img
                      src={song.artwork}
                      alt={song.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3
                      className={`font-sans font-medium text-sm sm:text-base truncate ${
                        isPlayingThis ? 'text-[#c97a56]' : 'text-[#f6f1e7]'
                      }`}
                    >
                      {song.title}
                    </h3>
                    <p className="text-xs text-[#9c9488] truncate mt-0.5">
                      <span className="text-[#e8dec8]">{song.movie}</span> · {song.year}
                    </p>
                    <p className="text-[11px] text-[#9c9488]/80 truncate mt-0.5">
                      {song.singer}
                    </p>
                  </div>
                </div>

                {/* Play Button */}
                <button
                  id={`play-song-btn-${song.id}`}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all flex-shrink-0 ml-3 ${
                    isPlayingThis
                      ? 'bg-[#c97a56] text-white'
                      : 'bg-white/5 text-[#9c9488] group-hover:text-white group-hover:bg-[#c97a56]'
                  }`}
                  aria-label={`Play ${song.title}`}
                >
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </button>
              </div>
            );
          })}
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
          />
        </div>
      </div>

      <Footer onOpenAbout={onOpenAbout} />
    </div>
  );
};
