import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES, loveSongs, melodySongs, rainSongs, heartbreakSongs } from '../data/musicData';
import { Song } from '../types';
import { Play, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { MusicPlayer } from '../components/MusicPlayer';
import { Footer } from '../sections/Footer';

interface PlaylistsPageProps {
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

export const PlaylistsPage: React.FC<PlaylistsPageProps> = ({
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
  const navigate = useNavigate();

  const getSongCountForCategory = (catId: string) => {
    switch (catId) {
      case 'love':
        return loveSongs.length;
      case 'melody':
        return melodySongs.length;
      case 'rain':
        return rainSongs.length;
      case 'heartbreak':
        return heartbreakSongs.length;
      default:
        return 0;
    }
  };

  const getFirstSongForCategory = (catId: string): Song | undefined => {
    switch (catId) {
      case 'love':
        return loveSongs[0];
      case 'melody':
        return melodySongs[0];
      case 'rain':
        return rainSongs[0];
      case 'heartbreak':
        return heartbreakSongs[0];
      default:
        return undefined;
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0a08] text-[#f6f1e7] flex flex-col justify-between pt-24 sm:pt-28">
      <main className="max-w-6xl mx-auto px-6 lg:px-12 w-full pb-28">
        
        {/* Top Header */}
        <div className="mb-12 sm:mb-16 text-center space-y-3">
          <button
            id="back-to-home-btn"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 text-xs text-[#9c9488] hover:text-[#e8dec8] transition-colors mb-2 focus:outline-none"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          
          <h1 className="font-serif-title text-4xl sm:text-5xl text-[#f6f1e7] tracking-tight">
            Playlists
          </h1>
          <p className="text-xs sm:text-sm text-[#9c9488] font-sans tracking-wide">
            Four moods from Telugu cinema · 2000 — 2018
          </p>
        </div>

        {/* 4 Large Visual Cards in 2 × 2 Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {CATEGORIES.map((playlist) => {
            const count = getSongCountForCategory(playlist.id);
            const firstSong = getFirstSongForCategory(playlist.id);

            return (
              <motion.div
                key={playlist.id}
                id={`playlist-card-${playlist.id}`}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                onClick={() => navigate(`/playlists/${playlist.id}`)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer bg-[#14120f] border border-white/10 hover:border-[#c97a56]/50 transition-all duration-500 shadow-2xl aspect-[16/11] sm:aspect-[16/10] flex flex-col justify-end"
              >
                {/* Visual Artwork */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={playlist.artwork}
                    alt={playlist.label}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.55] contrast-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a08] via-[#0c0a08]/40 to-transparent" />
                </div>

                {/* Card Content: Title, Description, Song Count, Play */}
                <div className="relative z-10 p-6 sm:p-8 flex items-end justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-baseline gap-2.5">
                      <h2 className="font-serif-title font-semibold text-2xl sm:text-3xl text-[#f6f1e7] tracking-wider group-hover:text-[#c97a56] transition-colors">
                        {playlist.label.toUpperCase()}
                      </h2>
                      <span className="font-telugu text-sm text-[#c97a56]/80 font-medium">
                        {playlist.teluguLabel}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#e8dec8]/80 font-sans">
                      {playlist.description}
                    </p>

                    <p className="text-[11px] text-[#9c9488] font-sans tracking-wide pt-1">
                      {count} songs
                    </p>
                  </div>

                  {/* Play Button */}
                  <button
                    id={`play-playlist-btn-${playlist.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (firstSong) {
                        onPlaySong(firstSong, playlist.id);
                      }
                      navigate(`/playlists/${playlist.id}`);
                    }}
                    className="w-11 h-11 rounded-full bg-white/15 text-white group-hover:bg-[#c97a56] group-hover:scale-110 flex items-center justify-center shadow-lg transition-all flex-shrink-0"
                    aria-label={`Play ${playlist.label} playlist`}
                  >
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </button>
                </div>
              </motion.div>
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
