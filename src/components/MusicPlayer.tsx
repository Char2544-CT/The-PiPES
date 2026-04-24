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
    <div className="w-full max-w-2xl mx-auto bg-zinc-900 border-2 border-zinc-700 rounded-lg p-8 shadow-2xl">
      <audio ref={audioRef} src={tracks[currentTrack].url} />

      <div className="mb-6">
        <h3 className="text-xl text-white mb-2">Now Playing</h3>
        <p className="text-3xl font-bold text-red-500">
          {tracks[currentTrack].title}
        </p>
        <p className="text-zinc-400">{tracks[currentTrack].duration}</p>
      </div>

      <div className="flex items-center justify-center gap-6 mb-8">
        <button
          title="Previous"
          onClick={prevTrack}
          className="p-3 rounded-full bg-zinc-800 hover:bg-zinc-700 transition-colors border border-zinc-600"
        >
          <SkipBack className="w-6 h-6 text-white" />
        </button>

        <button
          title={isPlaying ? "Pause" : "Play"}
          onClick={togglePlay}
          className="p-6 rounded-full bg-red-600 hover:bg-red-700 transition-colors shadow-lg shadow-red-900/50"
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 text-white" />
          ) : (
            <Play className="w-8 h-8 text-white ml-1" />
          )}
        </button>

        <button
          title="Next"
          onClick={nextTrack}
          className="p-3 rounded-full bg-zinc-800 hover:bg-zinc-700 transition-colors border border-zinc-600"
        >
          <SkipForward className="w-6 h-6 text-white" />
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
            <div className="flex justify-between items-center">
              <span className="text-white">{track.title}</span>
              <span className="text-zinc-400">{track.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
