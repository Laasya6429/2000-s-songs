import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {
  CATEGORIES,
  loveSongs,
  melodySongs,
  rainSongs,
  heartbreakSongs,
} from './data/musicData';
import { Song } from './types';
import { audioEngine } from './utils/audioEngine';
import { Navbar } from './components/Navbar';
import { AboutModal } from './components/AboutModal';
import { HomePage } from './pages/HomePage';
import { PlaylistsPage } from './pages/PlaylistsPage';
import { CategoryPage } from './pages/CategoryPage';

export default function App() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('love');
  const [currentSong, setCurrentSong] = useState<Song>(loveSongs[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.75);
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);

  // Helper to fetch queue strictly scoped to current playlist category
  const getQueueForCategory = (catId: string): Song[] => {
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

  // Playback timer
  useEffect(() => {
    let timer: any = null;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= currentSong.duration) {
            handleNextSong();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [isPlaying, currentSong, activeCategoryId]);

  // Volume change
  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    audioEngine.setVolume(newVol);
  };

  // Toggle Play / Pause
  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      audioEngine.stop();
    } else {
      setIsPlaying(true);
      audioEngine.start(currentSong.audioSampleTone || 'guitar', currentSong.bpm || 86);
      audioEngine.setVolume(volume);
    }
  };

  // Play a specific song with its category context
  const handlePlaySpecificSong = (song: Song, categoryId?: string) => {
    const targetCategory = categoryId || song.category || activeCategoryId;
    setActiveCategoryId(targetCategory);
    setCurrentSong(song);
    setCurrentTime(0);
    setIsPlaying(true);
    audioEngine.stop();
    audioEngine.start(song.audioSampleTone || 'guitar', song.bpm || 86);
    audioEngine.setVolume(volume);
  };

  // Next Track - stays inside CURRENT category queue
  const handleNextSong = () => {
    const currentQueue = getQueueForCategory(activeCategoryId);
    const currentIndex = currentQueue.findIndex((s) => s.id === currentSong.id);
    const nextIndex = currentIndex !== -1 ? (currentIndex + 1) % currentQueue.length : 0;
    handlePlaySpecificSong(currentQueue[nextIndex], activeCategoryId);
  };

  // Previous Track - stays inside CURRENT category queue
  const handlePrevSong = () => {
    const currentQueue = getQueueForCategory(activeCategoryId);
    const currentIndex = currentQueue.findIndex((s) => s.id === currentSong.id);
    const prevIndex =
      currentIndex !== -1
        ? (currentIndex - 1 + currentQueue.length) % currentQueue.length
        : currentQueue.length - 1;
    handlePlaySpecificSong(currentQueue[prevIndex], activeCategoryId);
  };

  // Switch category on Hero
  const handleSelectCategory = (catId: string) => {
    setActiveCategoryId(catId);
    const queue = getQueueForCategory(catId);
    if (queue.length > 0) {
      handlePlaySpecificSong(queue[0], catId);
    }
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0c0a08] text-[#f6f1e7] relative selection:bg-[#c97a56] selection:text-white">
        {/* Persistent Minimal Top Navbar */}
        <Navbar
          isPlaying={isPlaying}
          onOpenAbout={() => setIsAboutOpen(true)}
        />

        {/* Routes */}
        <Routes>
          {/* 1. Home / Hero Route */}
          <Route
            path="/"
            element={
              <HomePage
                currentSong={currentSong}
                isPlaying={isPlaying}
                onTogglePlay={handleTogglePlay}
                onPrev={handlePrevSong}
                onNext={handleNextSong}
                currentTime={currentTime}
                duration={currentSong.duration}
                onSeek={(t) => setCurrentTime(t)}
                volume={volume}
                onVolumeChange={handleVolumeChange}
                categories={CATEGORIES}
                activeCategoryId={activeCategoryId}
                onSelectCategory={handleSelectCategory}
                onOpenAbout={() => setIsAboutOpen(true)}
              />
            }
          />

          {/* 2. Four Playlists Overview Route */}
          <Route
            path="/playlists"
            element={
              <PlaylistsPage
                currentSong={currentSong}
                isPlaying={isPlaying}
                onTogglePlay={handleTogglePlay}
                onPrev={handlePrevSong}
                onNext={handleNextSong}
                currentTime={currentTime}
                duration={currentSong.duration}
                onSeek={(t) => setCurrentTime(t)}
                volume={volume}
                onVolumeChange={handleVolumeChange}
                onPlaySong={handlePlaySpecificSong}
                onOpenAbout={() => setIsAboutOpen(true)}
              />
            }
          />

          {/* 3. Category Song Listing Route */}
          <Route
            path="/playlists/:category"
            element={
              <CategoryPage
                currentSong={currentSong}
                isPlaying={isPlaying}
                onTogglePlay={handleTogglePlay}
                onPrev={handlePrevSong}
                onNext={handleNextSong}
                currentTime={currentTime}
                duration={currentSong.duration}
                onSeek={(t) => setCurrentTime(t)}
                volume={volume}
                onVolumeChange={handleVolumeChange}
                onPlaySong={handlePlaySpecificSong}
                onOpenAbout={() => setIsAboutOpen(true)}
              />
            }
          />
        </Routes>

        {/* About Dialog */}
        <AboutModal
          isOpen={isAboutOpen}
          onClose={() => setIsAboutOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}
