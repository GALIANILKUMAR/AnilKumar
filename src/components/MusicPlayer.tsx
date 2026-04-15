import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "AI Synthwave",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/300/300"
  },
  {
    id: 2,
    title: "Cyber Drift",
    artist: "Neural Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/neon2/300/300"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "Silicon Dreams",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/neon3/300/300"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="flex flex-col flex-1">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      {/* Now Playing Card */}
      <div className="bg-[#1a1a21] p-6 border-l-[4px] border-neon-magenta mb-[30px] rounded-sm relative">
        <div className="text-[20px] font-bold text-white mb-1 uppercase tracking-tight">{currentTrack.title}</div>
        <div className="text-[12px] text-text-dim mb-6 font-mono uppercase tracking-widest">{currentTrack.artist}</div>
        
        <div className="h-[3px] w-full bg-[#333] relative mb-8">
          <motion.div 
            className="absolute left-0 top-0 h-full bg-neon-magenta neon-shadow-magenta"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
          />
        </div>

        <div className="flex justify-start gap-4">
          <button onClick={handlePrev} className="w-12 h-12 border border-[#333] flex items-center justify-center text-white hover:border-neon-cyan transition-colors bg-black/20">
            <SkipBack size={18} />
          </button>
          <button 
            onClick={togglePlay}
            className="w-14 h-14 border-2 border-neon-magenta flex items-center justify-center text-neon-magenta hover:bg-neon-magenta/10 transition-all bg-black/20"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
          <button onClick={handleNext} className="w-12 h-12 border border-[#333] flex items-center justify-center text-white hover:border-neon-cyan transition-colors bg-black/20">
            <SkipForward size={18} />
          </button>
        </div>
      </div>

      {/* Playlist */}
      <div className="flex flex-col flex-grow">
        <div className="text-[8px] uppercase tracking-[2px] text-text-dim mb-3 font-sans font-bold">Up Next</div>
        <div className="flex flex-col">
          {TRACKS.map((track, index) => (
            <div 
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(index);
                setIsPlaying(true);
              }}
              className={`flex justify-between py-3 border-b border-[#1a1a21] text-[13px] cursor-pointer transition-colors ${index === currentTrackIndex ? 'text-neon-magenta' : 'text-text-main hover:text-white'}`}
            >
              <span>{String(index + 1).padStart(2, '0')}. {track.title}</span>
              <span className="text-text-dim font-mono">04:22</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
