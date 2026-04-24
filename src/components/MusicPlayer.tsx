import { useState, useRef } from "react";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";

interface Track {
  id: number;
  title: string;
  duration: string;
  url: string;
}

export function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const tracks: Track[] = [
    { id: 1, title: "Mood Ring", duration: "3:45", url: "#" },
    { id: 2, title: "Do It Again", duration: "4:12", url: "#" },
    { id: 3, title: "Crazy", duration: "3:58", url: "#" },
    { id: 4, title: "Cadillac", duration: "4:30", url: "#" },
  ];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % tracks.length);
    setIsPlaying(false);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(false);
  };

  return (
    <div className="mx-auto w-full max-w-2xl rounded-lg border-2 border-zinc-700 bg-zinc-900 p-4 shadow-2xl sm:p-8">
      <audio ref={audioRef} src={tracks[currentTrack].url} />

      <div className="mb-6">
        <h3 className="mb-2 text-lg text-white sm:text-xl">Now Playing</h3>
        <p className="text-2xl font-bold text-red-500 sm:text-3xl">
          {tracks[currentTrack].title}
        </p>
        <p className="text-sm text-zinc-400 sm:text-base">
          {tracks[currentTrack].duration}
        </p>
      </div>

      <div className="mb-8 flex items-center justify-center gap-3 sm:gap-6">
        <button
          title="Previous"
          onClick={prevTrack}
          className="rounded-full border border-zinc-600 bg-zinc-800 p-2.5 transition-colors hover:bg-zinc-700 sm:p-3"
        >
          <SkipBack className="h-5 w-5 text-white sm:h-6 sm:w-6" />
        </button>

        <button
          title={isPlaying ? "Pause" : "Play"}
          onClick={togglePlay}
          className="rounded-full bg-red-600 p-4 shadow-lg shadow-red-900/50 transition-colors hover:bg-red-700 sm:p-6"
        >
          {isPlaying ? (
            <Pause className="h-6 w-6 text-white sm:h-8 sm:w-8" />
          ) : (
            <Play className="ml-0.5 h-6 w-6 text-white sm:ml-1 sm:h-8 sm:w-8" />
          )}
        </button>

        <button
          title="Next"
          onClick={nextTrack}
          className="rounded-full border border-zinc-600 bg-zinc-800 p-2.5 transition-colors hover:bg-zinc-700 sm:p-3"
        >
          <SkipForward className="h-5 w-5 text-white sm:h-6 sm:w-6" />
        </button>
      </div>

      <div className="space-y-2">
        {tracks.map((track, index) => (
          <div
            key={track.id}
            onClick={() => {
              setCurrentTrack(index);
              setIsPlaying(false);
            }}
            className={`p-3 rounded cursor-pointer transition-colors ${
              currentTrack === index
                ? "bg-red-900/50 border border-red-700"
                : "bg-zinc-800/50 hover:bg-zinc-800 border border-transparent"
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="min-w-0 truncate text-sm text-white sm:text-base">
                {track.title}
              </span>
              <span className="shrink-0 text-sm text-zinc-400 sm:text-base">
                {track.duration}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
