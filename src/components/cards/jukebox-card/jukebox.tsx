'use client';

import { useRef, useState, useEffect } from 'react';
import { Volume1, Play, Pause, LoaderCircle } from 'lucide-react';

export function Jukebox() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const [volume, setVolume] = useState(60);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    setPlaybackError(null);

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setIsLoading(false);
      return;
    }

    if (!audio.hasAttribute('src')) {
      audio.src = '/song.mp3';
    }

    setIsPlaying(true);
    setIsLoading(true);
    void audio.play().catch((error: unknown) => {
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }

      setIsPlaying(false);
      setIsLoading(false);
      setPlaybackError('Unable to play the song. Please try again.');
    });
  };

  // Update volume when it changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  return (
    <div className="my-auto flex justify-center">
      <div className="flex flex-col items-center gap-y-1">
        <audio
          ref={audioRef}
          preload="none"
          aria-label="Jukebox audio"
          onPlaying={() => setIsLoading(false)}
          onWaiting={() => {
            if (audioRef.current && !audioRef.current.paused) {
              setIsLoading(true);
            }
          }}
          onPause={() => {
            setIsPlaying(false);
            setIsLoading(false);
          }}
          onEnded={() => {
            setIsPlaying(false);
            setIsLoading(false);
          }}
          onError={() => {
            setIsPlaying(false);
            setIsLoading(false);
            setPlaybackError('Unable to play the song. Please try again.');
          }}
        >
          Your browser does not support the <code>audio</code> element.
        </audio>
        <div className="flex rounded-sm border border-slate-400 px-2 py-1">
          <button
            className="h-full border-r px-2"
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Pause the audio' : 'Play the audio'}
            aria-busy={isLoading}
          >
            {isLoading ? (
              <LoaderCircle size={16} className="animate-spin" />
            ) : isPlaying ? (
              <Pause size={16} />
            ) : (
              <Play size={16} />
            )}
          </button>
          <div className="flex w-full items-center gap-x-1 px-3">
            <Volume1 size={22} />
            <input
              className="w-full accent-slate-500"
              type="range"
              max="100"
              min="0"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Adjust the volume"
            />
          </div>
        </div>
        {playbackError && (
          <span role="alert" className="text-xs text-red-600">
            {playbackError}
          </span>
        )}
      </div>
    </div>
  );
}
