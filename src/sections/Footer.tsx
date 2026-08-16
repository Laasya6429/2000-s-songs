import React from 'react';
import { Link } from 'react-router-dom';

interface FooterProps {
  onOpenAbout?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAbout }) => {
  return (
    <footer
      id="section-about"
      className="py-14 sm:py-16 px-6 lg:px-12 border-t border-white/5 bg-[#0a0908]"
    >
      <div className="max-w-4xl mx-auto text-center space-y-3">
        {/* Brand */}
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-1.5 focus:outline-none"
        >
          <span className="font-serif-title font-bold text-2xl text-[#f6f1e7]">
            00s
          </span>
          <span className="font-telugu text-2xl font-bold text-[#c97a56]">
            లో
          </span>
        </Link>

        {/* Subtitle & Tagline */}
        <div className="space-y-1">
          <p className="text-xs text-[#9c9488] font-sans tracking-widest uppercase">
            Telugu · 2000—2018
          </p>
          <p className="font-serif-title italic text-sm text-[#e8dec8]/80">
            Songs you grew up with.
          </p>
        </div>

        {/* Minimal Navigation Links: Playlists, About */}
        <div className="flex items-center justify-center gap-6 pt-3 text-xs font-sans text-[#9c9488]">
          <Link
            to="/playlists"
            id="footer-nav-playlists"
            className="hover:text-[#f6f1e7] transition-colors focus:outline-none"
          >
            Playlists
          </Link>
          <button
            id="footer-nav-about"
            onClick={onOpenAbout}
            className="hover:text-[#f6f1e7] transition-colors focus:outline-none"
          >
            About
          </button>
        </div>
      </div>
    </footer>
  );
};
