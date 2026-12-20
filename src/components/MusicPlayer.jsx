import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, VolumeX } from 'lucide-react';
import { SITE_CONFIG } from '../data/memories';

export default function MusicPlayer({ autoStartSignal }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(!SITE_CONFIG.audioUrl);

  // Set gentle default volume once mounted
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.4;
    audio.loop = true;
  }, []);

  // Only attempt to play after explicit user click on "OPEN YOUR BIRTHDAY GIFT"
  useEffect(() => {
    if (!autoStartSignal || audioUnavailable) return;
    const audio = audioRef.current;
    if (!audio) return;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Gracefully remain paused if browser blocks playback
          setIsPlaying(false);
        });
    }
  }, [autoStartSignal, audioUnavailable]);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio || audioUnavailable) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }
  };

  if (audioUnavailable) {
    return (
      <div
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-[#D8C3A5]/60 bg-[#FFFFFF]/90 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#26364A]/65 shadow-md backdrop-blur-sm"
        title="Add an MP3 to src/assets/music/birthday-song.mp3 to enable background music"
      >
        <VolumeX className="h-3.5 w-3.5 text-[#8B5E5E]" strokeWidth={1.6} />
        <span className="hidden sm:inline">No Audio</span>
      </div>
    );
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={SITE_CONFIG.audioUrl}
        preload="none"
        onError={() => setAudioUnavailable(true)}
        onEnded={() => setIsPlaying(false)}
      />

      <motion.button
        type="button"
        onClick={togglePlayback}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isPlaying}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#B69A65]/55 bg-[#26364A]/92 px-4 py-2.5 text-[#F5EFE5] shadow-[0_14px_30px_-14px_rgba(27,39,54,0.65)] backdrop-blur-md transition-all duration-300 hover:bg-[#1B2736] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69A65] cursor-pointer"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D8C3A5]/45 bg-[#F5EFE5]/10">
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 text-[#D8C3A5]" strokeWidth={1.8} />
          ) : (
            <Play className="h-3.5 w-3.5 text-[#D8C3A5] translate-x-[0.5px]" strokeWidth={1.8} />
          )}
        </span>

        {/* Subtle animated bars */}
        <span aria-hidden="true" className="hidden sm:flex items-end gap-[2.5px] h-3.5">
          {[0.45, 0.9, 0.6].map((base, idx) => (
            <motion.span
              key={idx}
              className="w-[2px] rounded-full bg-[#D8C3A5]"
              animate={
                isPlaying
                  ? { height: ['4px', `${10 + idx * 2}px`, '5px'] }
                  : { height: `${Math.round(base * 10)}px` }
              }
              transition={
                isPlaying
                  ? {
                      duration: 0.95 + idx * 0.18,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                    }
                  : { duration: 0.3 }
              }
            />
          ))}
        </span>

        <span className="text-[11px] uppercase tracking-[0.2em] pr-0.5">
          {isPlaying ? 'Pause' : 'Music'}
        </span>
      </motion.button>
    </>
  );
}
