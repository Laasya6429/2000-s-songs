export interface Playlist {
  id: string;
  name: string;
  teluguName?: string;
  description: string;
  image: string;
  accentColor?: string;
}

export interface Song {
  id: string;
  title: string;
  teluguTitle?: string;
  movie: string;
  teluguMovie?: string;
  year: number;
  singer: string;
  musicDirector?: string;
  category: string; // 'love' | 'melody' | 'rain' | 'heartbreak'
  artwork: string;
  youtubeId: string | null;
  duration: number; // in seconds
}

// Category alias for compatibility
export type Category = Playlist;
