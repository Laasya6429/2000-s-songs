import React from 'react';

export const YouTubePlayer: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed -left-[9999px] -top-[9999px] w-[320px] h-[180px] pointer-events-none opacity-[0.01] overflow-hidden z-[-1]"
    >
      <div id="youtube-iframe-container" className="w-full h-full" />
    </div>
  );
};
