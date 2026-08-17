import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MusicPlayerProvider, useMusicPlayer } from './context/MusicPlayerContext';
import { YouTubePlayer } from './components/YouTubePlayer';
import { Navbar } from './components/Navbar';
import { AboutModal } from './components/AboutModal';
import { HomePage } from './pages/HomePage';
import { PlaylistsPage } from './pages/PlaylistsPage';
import { CategoryPage } from './pages/CategoryPage';

function MainLayout() {
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);
  const player = useMusicPlayer();

  return (
    <div className="min-h-screen bg-[#0c0a08] text-[#f6f1e7] relative selection:bg-[#c97a56] selection:text-white">
      {/* Background YouTube IFrame Player */}
      <YouTubePlayer />

      {/* Persistent Minimal Top Navbar */}
      <Navbar
        isPlaying={player.isPlaying}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      {/* Persistent Page Routes */}
      <Routes>
        {/* 1. Home / Hero Route */}
        <Route
          path="/"
          element={
            <HomePage
              currentSong={player.currentSong}
              isPlaying={player.isPlaying}
              onTogglePlay={player.togglePlay}
              onPrev={player.prevSong}
              onNext={player.nextSong}
              currentTime={player.currentTime}
              duration={player.duration}
              onSeek={player.seek}
              volume={player.volume}
              onVolumeChange={player.changeVolume}
              categories={player.playlists}
              activeCategoryId={player.activeCategoryId}
              onSelectCategory={player.selectCategory}
              onOpenAbout={() => setIsAboutOpen(true)}
              errorMessage={player.errorMessage}
            />
          }
        />

        {/* 2. Four Playlists Overview Route */}
        <Route
          path="/playlists"
          element={
            <PlaylistsPage
              currentSong={player.currentSong}
              isPlaying={player.isPlaying}
              onTogglePlay={player.togglePlay}
              onPrev={player.prevSong}
              onNext={player.nextSong}
              currentTime={player.currentTime}
              duration={player.duration}
              onSeek={player.seek}
              volume={player.volume}
              onVolumeChange={player.changeVolume}
              onPlaySong={player.playSong}
              onOpenAbout={() => setIsAboutOpen(true)}
              errorMessage={player.errorMessage}
            />
          }
        />

        {/* 3. Category Song Listing Route */}
        <Route
          path="/playlists/:category"
          element={
            <CategoryPage
              currentSong={player.currentSong}
              isPlaying={player.isPlaying}
              onTogglePlay={player.togglePlay}
              onPrev={player.prevSong}
              onNext={player.nextSong}
              currentTime={player.currentTime}
              duration={player.duration}
              onSeek={player.seek}
              volume={player.volume}
              onVolumeChange={player.changeVolume}
              onPlaySong={player.playSong}
              onOpenAbout={() => setIsAboutOpen(true)}
              errorMessage={player.errorMessage}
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
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MusicPlayerProvider>
        <MainLayout />
      </MusicPlayerProvider>
    </BrowserRouter>
  );
}
