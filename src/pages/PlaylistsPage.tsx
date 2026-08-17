import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PLAYLISTS, loveSongs, melodySongs, rainSongs, heartbreakSongs } from '../data/musicData';
import { Song, Playlist } from '../types';
import { ArrowLeft } from 'lucide-react';
import { PlaylistCard } from '../components/PlaylistCard';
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
  errorMessage?: string | null;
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
  errorMessage,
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
            className="inline-flex items-center gap-1.5 text-xs text-[#9c9488] hover:text-[#e8dec8] transition-colors mb-2 focus:outline-none cursor-pointer"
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
          {PLAYLISTS.map((playlist: Playlist) => {
            const count = getSongCountForCategory(playlist.id);
            const firstSong = getFirstSongForCategory(playlist.id);

            return (
              <PlaylistCard
                key={playlist.id}
                playlist={playlist}
                songCount={count}
                firstSong={firstSong}
                onOpen={(id) => navigate(`/playlists/${id}`)}
                onPlay={(song, catId) => onPlaySong(song, catId)}
              />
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
            errorMessage={errorMessage}
          />
        </div>
      </div>

      <Footer onOpenAbout={onOpenAbout} />
    </div>
  );
};
