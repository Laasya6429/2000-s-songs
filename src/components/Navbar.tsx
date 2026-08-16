import React, { useState } from 'react';
import { Disc3, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  isPlaying: boolean;
  onOpenAbout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isPlaying, onOpenAbout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex items-center justify-between pointer-events-auto">
        {/* Brand Logo -> Link to Home */}
        <Link
          to="/"
          id="brand-logo-btn"
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#171411]/80 border border-white/10 backdrop-blur-md transition-transform group-hover:scale-105">
            <Disc3
              className={`w-4 h-4 text-[#c97a56] ${isPlaying ? 'animate-spin' : ''}`}
              style={{ animationDuration: '5s' }}
            />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-serif-title font-bold text-xl tracking-tight text-[#f6f1e7] group-hover:text-[#c97a56] transition-colors">
              00s
            </span>
            <span className="font-telugu text-xl font-bold text-[#c97a56]">
              లో
            </span>
          </div>
        </Link>

        {/* Desktop Minimal Navigation: Playlists, About */}
        <nav className="hidden md:flex items-center gap-7">
          <Link
            to="/playlists"
            id="nav-link-playlists"
            className={`text-sm font-sans tracking-wide transition-colors py-1 focus:outline-none ${
              location.pathname.startsWith('/playlists')
                ? 'text-[#c97a56] font-medium'
                : 'text-[#e8dec8]/75 hover:text-[#f6f1e7]'
            }`}
          >
            Playlists
          </Link>
          <button
            id="nav-link-about"
            onClick={onOpenAbout}
            className="text-sm font-sans tracking-wide text-[#e8dec8]/75 hover:text-[#f6f1e7] transition-colors py-1 focus:outline-none"
          >
            About
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            id="mobile-nav-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full bg-[#171411]/80 border border-white/10 backdrop-blur-md text-[#f6f1e7] hover:text-[#c97a56] transition-colors focus:outline-none"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-6 mt-1 p-5 rounded-2xl bg-[#14120f]/95 border border-white/10 backdrop-blur-xl pointer-events-auto shadow-2xl space-y-3"
          >
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-left py-2 text-sm text-[#e8dec8] hover:text-[#c97a56] transition-colors"
              >
                Home
              </Link>
              <Link
                to="/playlists"
                onClick={() => setMobileMenuOpen(false)}
                className="text-left py-2 text-sm text-[#e8dec8] hover:text-[#c97a56] transition-colors"
              >
                Playlists
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenAbout) onOpenAbout();
                }}
                className="text-left py-2 text-sm text-[#e8dec8] hover:text-[#c97a56] transition-colors"
              >
                About
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
