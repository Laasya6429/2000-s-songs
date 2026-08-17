import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  ReactNode,
} from 'react';
import { Song, Playlist } from '../types';
import {
  PLAYLISTS,
  loveSongs,
  melodySongs,
  rainSongs,
  heartbreakSongs,
} from '../data/musicData';
import { youtubeService, PlayerState } from '../services/youtubePlayer';

interface MusicPlayerContextType {
  currentSong: Song;
  activeCategoryId: string;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  errorMessage: string | null;
  togglePlay: () => void;
  playSong: (song: Song, categoryId?: string) => void;
  nextSong: () => void;
  prevSong: () => void;
  seek: (seconds: number) => void;
  changeVolume: (vol: number) => void;
  selectCategory: (catId: string) => void;
  playlists: Playlist[];
}

const MusicPlayerContext = createContext<MusicPlayerContextType | null>(null);

const getSongsForCategory = (catId: string): Song[] => {
  switch (catId) {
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

export const MusicPlayerProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('love');
  const [currentSong, setCurrentSong] = useState<Song>(loveSongs[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(loveSongs[0].duration || 240);
  const [volume, setVolume] = useState<number>(0.8);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Store ref to handle next song without stale closures
  const stateRef = useRef({
    activeCategoryId,
    currentSong,
    volume,
  });

  useEffect(() => {
    stateRef.current = {
      activeCategoryId,
      currentSong,
      volume,
    };
  }, [activeCategoryId, currentSong, volume]);

  // Handle playing a song
  const playSong = useCallback((song: Song, categoryId?: string) => {
    const targetCat = categoryId || song.category || stateRef.current.activeCategoryId;
    setActiveCategoryId(targetCat);
    setCurrentSong(song);
    setCurrentTime(0);
    setDuration(song.duration || 240);

    if (!song.youtubeId) {
      setIsPlaying(false);
      setErrorMessage('Playback unavailable for this track');
      youtubeService.pause();
      return;
    }

    setErrorMessage(null);
    youtubeService.loadVideo(song.youtubeId, true);
    youtubeService.setVolume(stateRef.current.volume);
  }, []);

  // Next song in category queue
  const nextSong = useCallback(() => {
    const { activeCategoryId: catId, currentSong: curSong } = stateRef.current;
    const queue = getSongsForCategory(catId);
    if (!queue || queue.length === 0) return;

    const currentIndex = queue.findIndex((s) => s.id === curSong.id);
    const nextIndex = currentIndex !== -1 ? (currentIndex + 1) % queue.length : 0;
    const next = queue[nextIndex];
    playSong(next, catId);
  }, [playSong]);

  // Previous song in category queue
  const prevSong = useCallback(() => {
    const { activeCategoryId: catId, currentSong: curSong } = stateRef.current;
    const queue = getSongsForCategory(catId);
    if (!queue || queue.length === 0) return;

    const currentIndex = queue.findIndex((s) => s.id === curSong.id);
    const prevIndex =
      currentIndex !== -1
        ? (currentIndex - 1 + queue.length) % queue.length
        : queue.length - 1;
    const prev = queue[prevIndex];
    playSong(prev, catId);
  }, [playSong]);

  // Toggle play / pause
  const togglePlay = useCallback(() => {
    if (isPlaying) {
      youtubeService.pause();
      setIsPlaying(false);
    } else {
      if (!currentSong.youtubeId) {
        setErrorMessage('Playback unavailable for this track');
        return;
      }
      setErrorMessage(null);
      youtubeService.play();
    }
  }, [isPlaying, currentSong]);

  // Seek position
  const seek = useCallback((seconds: number) => {
    setCurrentTime(seconds);
    youtubeService.seekTo(seconds);
  }, []);

  // Change volume
  const changeVolume = useCallback((vol: number) => {
    setVolume(vol);
    youtubeService.setVolume(vol);
  }, []);

  // Select category from switcher
  const selectCategory = useCallback(
    (catId: string) => {
      setActiveCategoryId(catId);
      const queue = getSongsForCategory(catId);
      if (queue && queue.length > 0) {
        playSong(queue[0], catId);
      }
    },
    [playSong]
  );

  // Initialize YouTube service once on mount
  useEffect(() => {
    youtubeService.init('youtube-iframe-container', {
      onReady: () => {
        youtubeService.setVolume(volume);
      },
      onStateChange: (stateCode: number, stateName: PlayerState) => {
        if (stateName === 'playing') {
          setIsPlaying(true);
          setErrorMessage(null);
        } else if (stateName === 'paused' || stateName === 'cued') {
          setIsPlaying(false);
        } else if (stateName === 'ended') {
          setIsPlaying(false);
          nextSong();
        }
      },
      onError: (_code: number, message: string) => {
        setIsPlaying(false);
        setErrorMessage(message);
      },
      onAutoplayBlocked: () => {
        setIsPlaying(false);
        setErrorMessage('Press play to start');
      },
    });
  }, [nextSong, volume]);

  // Poll playback progress while song is playing
  useEffect(() => {
    let intervalId: any = null;
    if (isPlaying) {
      intervalId = setInterval(() => {
        const cur = youtubeService.getCurrentTime();
        const dur = youtubeService.getDuration();
        if (cur >= 0) setCurrentTime(cur);
        if (dur > 0) setDuration(dur);
      }, 500);
    }
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isPlaying]);

  return (
    <MusicPlayerContext.Provider
      value={{
        currentSong,
        activeCategoryId,
        isPlaying,
        currentTime,
        duration,
        volume,
        errorMessage,
        togglePlay,
        playSong,
        nextSong,
        prevSong,
        seek,
        changeVolume,
        selectCategory,
        playlists: PLAYLISTS,
      }}
    >
      {children}
    </MusicPlayerContext.Provider>
  );
};

export const useMusicPlayer = (): MusicPlayerContextType => {
  const context = useContext(MusicPlayerContext);
  if (!context) {
    throw new Error('useMusicPlayer must be used within a MusicPlayerProvider');
  }
  return context;
};
