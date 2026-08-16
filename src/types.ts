export interface Song {
  id: string;
  title: string;
  teluguTitle: string;
  movie: string;
  teluguMovie: string;
  year: number;
  singer: string;
  musicDirector: string;
  category: string;
  artwork: string;
  heroBg?: string;
  moodQuote: string;
  teluguLyricsSnippet: string;
  englishLyricsSnippet: string;
  duration: number; // in seconds
  audioSampleTone?: 'guitar' | 'piano' | 'flute' | 'violin' | 'synth';
  bpm?: number;
}

export interface Category {
  id: string;
  label: string;
  teluguLabel: string;
  tagline: string;
  description: string;
  eraQuote: string;
  accentColor: string;
  artwork: string;
}

export interface YearMilestone {
  year: number;
  highlightMovie: string;
  highlightComposer: string;
  quote: string;
  songsCount: number;
}
