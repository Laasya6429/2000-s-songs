import React from 'react';
import { X, Heart, Disc3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-lg rounded-2xl bg-[#14120f] border border-white/10 p-7 sm:p-8 text-[#f6f1e7] shadow-2xl space-y-6"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full text-[#9c9488] hover:text-[#f6f1e7] hover:bg-white/5 transition-colors focus:outline-none"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#1c1814] border border-[#c97a56]/30 text-[#c97a56]">
                <Disc3 className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif-title font-bold text-2xl text-[#f6f1e7]">
                    00s
                  </span>
                  <span className="font-telugu text-2xl font-bold text-[#c97a56]">
                    లో
                  </span>
                </div>
                <p className="text-xs text-[#9c9488] font-sans tracking-wider uppercase">
                  Telugu Cinema · 2000 — 2018
                </p>
              </div>
            </div>

            {/* Narrative */}
            <div className="space-y-3.5 text-sm text-[#e8dec8]/85 font-sans leading-relaxed">
              <p>
                <strong className="text-[#f6f1e7] font-medium">00s లో</strong> is a quiet, curated digital archive dedicated to the songs of our youth — when music was discovered through cassette tapes, MP3 CDs, FM radio broadcasts, and long night terrace walks.
              </p>
              <p>
                From timeless Harris Jayaraj synths and Devi Sri Prasad rhythms to Keeravani and Mani Sharma masterworks, these melodies shaped a generation of Telugu cinema lovers.
              </p>
            </div>

            {/* Mood Summary */}
            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs text-[#9c9488]">
              <span className="flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-[#c97a56]" />
                Curated for nostalgia
              </span>
              <span>4 Playlists · 32 Classics</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
