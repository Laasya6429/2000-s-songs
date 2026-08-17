import React from 'react';
import { Song } from '../types';
import { Play, Pause } from 'lucide-react';

interface SongRowProps {
  song: Song;
  isPlayingThis: boolean;
  onPlay: (song: Song) => void;
}

export const SongRow: React.FC<SongRowProps> = ({
  song,
  isPlayingThis,
  onPlay,
}) => {
  const isAvailable = Boolean(song.youtubeId);

  return (
    <div
      id={`song-row-${song.id}`}
      onClick={() => onPlay(song)}
      className={`group flex items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 ${
        isAvailable ? 'cursor-pointer' : 'cursor-default opacity-75'
      } ${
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
          <div className="flex items-center gap-2">
            <h3
              className={`font-sans font-medium text-sm sm:text-base truncate ${
                isPlayingThis ? 'text-[#c97a56]' : 'text-[#f6f1e7]'
              }`}
            >
              {song.title}
            </h3>
            {!isAvailable && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-[#9c9488] flex-shrink-0 border border-white/10 font-sans">
                Playback unavailable
              </span>
            )}
          </div>
          <p className="text-xs text-[#9c9488] truncate mt-0.5">
            <span className="text-[#e8dec8]">{song.movie}</span> · {song.year}
          </p>
          <p className="text-[11px] text-[#9c9488]/80 truncate mt-0.5">
            {song.singer}
          </p>
        </div>
      </div>

      {/* Play / Pause indicator Button */}
      {isAvailable ? (
        <button
          id={`play-song-btn-${song.id}`}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all flex-shrink-0 ml-3 ${
            isPlayingThis
              ? 'bg-[#c97a56] text-white'
              : 'bg-white/5 text-[#9c9488] group-hover:text-white group-hover:bg-[#c97a56]'
          }`}
          aria-label={`Play ${song.title}`}
        >
          {isPlayingThis ? (
            <Pause className="w-3.5 h-3.5 fill-current" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
          )}
        </button>
      ) : (
        <div className="text-xs text-[#9c9488]/60 px-2 py-1 flex-shrink-0 ml-3 font-sans">
          Unavailable
        </div>
      )}
    </div>
  );
};
