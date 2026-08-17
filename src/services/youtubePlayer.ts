declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export type PlayerState =
  | 'unstarted'
  | 'ended'
  | 'playing'
  | 'paused'
  | 'buffering'
  | 'cued';

export interface YouTubePlayerCallbacks {
  onReady?: () => void;
  onStateChange?: (stateCode: number, stateName: PlayerState) => void;
  onError?: (errorCode: number, message: string) => void;
  onAutoplayBlocked?: () => void;
}

class YouTubePlayerService {
  private player: any = null;
  private isApiScriptLoading = false;
  private isReady = false;
  private pendingVideoId: string | null = null;
  private callbacks: YouTubePlayerCallbacks = {};

  public init(containerId: string, callbacks: YouTubePlayerCallbacks): void {
    this.callbacks = callbacks;

    if (window.YT && window.YT.Player) {
      this.createPlayer(containerId);
    } else {
      this.loadApiScript(() => {
        this.createPlayer(containerId);
      });
    }
  }

  private loadApiScript(onScriptReady: () => void): void {
    if (this.isApiScriptLoading) {
      // Script is already being loaded, attach listener if ready
      if (window.YT && window.YT.Player) {
        onScriptReady();
      }
      return;
    }
    this.isApiScriptLoading = true;

    const existingScript = document.getElementById('youtube-iframe-api');
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.id = 'youtube-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);
    }

    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (previousReady) {
        try {
          previousReady();
        } catch (e) {
          console.warn(e);
        }
      }
      onScriptReady();
    };
  }

  private createPlayer(containerId: string): void {
    if (this.player) return;

    try {
      this.player = new window.YT.Player(containerId, {
        height: '180',
        width: '320',
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          enablejsapi: 1,
        },
        events: {
          onReady: () => {
            this.isReady = true;
            if (this.callbacks.onReady) {
              this.callbacks.onReady();
            }
            if (this.pendingVideoId) {
              const videoId = this.pendingVideoId;
              this.pendingVideoId = null;
              this.loadVideo(videoId, true);
            }
          },
          onStateChange: (event: any) => {
            const data = event.data;
            let stateName: PlayerState = 'unstarted';

            // YT.PlayerState: PLAYING = 1, PAUSED = 2, BUFFERING = 3, ENDED = 0, CUED = 5
            if (data === 1) stateName = 'playing';
            else if (data === 2) stateName = 'paused';
            else if (data === 3) stateName = 'buffering';
            else if (data === 0) stateName = 'ended';
            else if (data === 5) stateName = 'cued';

            if (this.callbacks.onStateChange) {
              this.callbacks.onStateChange(data, stateName);
            }
          },
          onError: (event: any) => {
            const code = event.data;
            let message = "This track can't be played here.";
            if (code === 2) message = 'Invalid video ID.';
            else if (code === 5) message = 'HTML5 player playback error.';
            else if (code === 100) message = 'Track video not found or removed.';
            else if (code === 101 || code === 150) message = "Playback restricted by content owner.";

            if (this.callbacks.onError) {
              this.callbacks.onError(code, message);
            }
          },
          onAutoplayBlocked: () => {
            if (this.callbacks.onAutoplayBlocked) {
              this.callbacks.onAutoplayBlocked();
            }
          },
        },
      });
    } catch (e) {
      console.warn('YouTube Player creation failed', e);
    }
  }

  public isPlayerReady(): boolean {
    return this.isReady && this.player !== null;
  }

  public loadVideo(videoId: string | null, autoPlay = true): void {
    if (!videoId) {
      this.pendingVideoId = null;
      this.pause();
      return;
    }

    if (!this.isReady || !this.player) {
      this.pendingVideoId = videoId;
      return;
    }

    try {
      if (autoPlay && typeof this.player.loadVideoById === 'function') {
        this.player.loadVideoById({ videoId });
      } else if (typeof this.player.cueVideoById === 'function') {
        this.player.cueVideoById({ videoId });
      }
    } catch (e) {
      console.warn('Failed to load video on YouTube player', e);
    }
  }

  public play(): void {
    if (this.player && this.isReady && typeof this.player.playVideo === 'function') {
      try {
        this.player.playVideo();
      } catch (e) {
        console.warn('Play video failed', e);
      }
    }
  }

  public pause(): void {
    if (this.player && this.isReady && typeof this.player.pauseVideo === 'function') {
      try {
        this.player.pauseVideo();
      } catch (e) {
        console.warn('Pause video failed', e);
      }
    }
  }

  public seekTo(seconds: number): void {
    if (this.player && this.isReady && typeof this.player.seekTo === 'function') {
      try {
        this.player.seekTo(seconds, true);
      } catch (e) {
        console.warn('Seek video failed', e);
      }
    }
  }

  public setVolume(volume: number): void {
    // volume: 0..1 -> 0..100
    if (this.player && this.isReady && typeof this.player.setVolume === 'function') {
      try {
        const rounded = Math.max(0, Math.min(100, Math.round(volume * 100)));
        this.player.setVolume(rounded);
      } catch (e) {
        console.warn('Set volume failed', e);
      }
    }
  }

  public getCurrentTime(): number {
    if (this.player && this.isReady && typeof this.player.getCurrentTime === 'function') {
      try {
        return this.player.getCurrentTime() || 0;
      } catch {
        return 0;
      }
    }
    return 0;
  }

  public getDuration(): number {
    if (this.player && this.isReady && typeof this.player.getDuration === 'function') {
      try {
        return this.player.getDuration() || 0;
      } catch {
        return 0;
      }
    }
    return 0;
  }

  public destroy(): void {
    if (this.player && typeof this.player.destroy === 'function') {
      try {
        this.player.destroy();
      } catch (e) {
        console.warn('Destroy player failed', e);
      }
      this.player = null;
      this.isReady = false;
    }
  }
}

export const youtubeService = new YouTubePlayerService();
