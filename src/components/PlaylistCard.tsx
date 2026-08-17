import React from 'react';
import { Playlist, Song } from '../types';
import { Play } from 'lucide-react';
import { motion } from 'motion/react';

interface PlaylistCardProps {
  playlist: Playlist;
  songCount: number;
  firstSong?: Song;
  onOpen: (playlistId: string) => void;
  onPlay: (song: Song, playlistId: string) => void;
}

export const PlaylistCard: React.FC<PlaylistCardProps> = ({
  playlist,
  songCount,
  firstSong,
  onOpen,
  onPlay,
}) => {
  return (
    <motion.div
      id={`playlist-card-${playlist.id}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      onClick={() => onOpen(playlist.id)}
      className="group relative rounded-2xl overflow-hidden cursor-pointer bg-[#14120f] border border-white/10 hover:border-[#c97a56]/50 transition-all duration-500 shadow-2xl aspect-[16/11] sm:aspect-[16/10] flex flex-col justify-end"
    >
      {/* Visual Artwork */}
      <div className="absolute inset-0 z-0">
        <img
          src={playlist.image}
          alt={playlist.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.55] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a08] via-[#0c0a08]/40 to-transparent" />
      </div>

      {/* Card Content: Title, Telugu Name, Description, Song Count, Play */}
      <div className="relative z-10 p-6 sm:p-8 flex items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-baseline gap-2.5">
            <h2 className="font-serif-title font-semibold text-2xl sm:text-3xl text-[#f6f1e7] tracking-wider group-hover:text-[#c97a56] transition-colors">
              {playlist.name.toUpperCase()}
            </h2>
            {playlist.teluguName && (
              <span className="font-telugu text-sm text-[#c97a56]/80 font-medium">
                {playlist.teluguName}
              </span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-[#e8dec8]/80 font-sans">
            {playlist.description}
          </p>

          <p className="text-[11px] text-[#9c9488] font-sans tracking-wide pt-1">
            {songCount} songs
          </p>
        </div>

        {/* Quick Play Button */}
        <button
          id={`play-playlist-btn-${playlist.id}`}
          onClick={(e) => {
            e.stopPropagation();
            if (firstSong) {
              onPlay(firstSong, playlist.id);
            }
            onOpen(playlist.id);
          }}
          className="w-11 h-11 rounded-full bg-white/15 text-white group-hover:bg-[#c97a56] group-hover:scale-110 flex items-center justify-center shadow-lg transition-all flex-shrink-0"
          aria-label={`Play ${playlist.name} playlist`}
        >
          <Play className="w-4 h-4 fill-current ml-0.5" />
        </button>
      </div>
    </motion.div>
  );
};
