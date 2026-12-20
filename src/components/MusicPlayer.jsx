import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { SITE_CONFIG } from '../data/memories';

const MusicPlayer = forwardRef(function MusicPlayer(_, ref) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(!SITE_CONFIG.audioUrl);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.4;
    audio.loop = true;
  }, []);

  // Expose synchronous play() so it runs directly inside user click gestures (e.g. Cut The Cake)
  useImperativeHandle(ref, () => ({
    startMusic() {
      const audio = audioRef.current;
      if (!audio || audioUnavailable) return;
      audio.muted = false;
      setIsMuted(false);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    },
    stopMusic() {
      const audio = audioRef.current;
      if (!audio) return;
      audio.pause();
      audio.currentTime = 0;
      setIsPlaying(false);
    },
  }));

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

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio || audioUnavailable) return;
    const next = !isMuted;
    audio.muted = next;
    setIsMuted(next);
  };

  if (audioUnavailable) {
    return null;
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={SITE_CONFIG.audioUrl}
        preload="auto"
        onError={() => setAudioUnavailable(true)}
        onEnded={() => setIsPlaying(false)}
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-5 sm:right-5 z-50 flex items-center gap-1 rounded-full border border-[#B69A65]/55 bg-[#26364A]/92 p-1.5 text-[#F5EFE5] shadow-[0_14px_30px_-14px_rgba(27,39,54,0.65)] backdrop-blur-md"
        role="group"
        aria-label="Background music controls"
      >
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          aria-pressed={isPlaying}
          className="inline-flex min-h-[38px] items-center gap-2 rounded-full px-3 text-[11px] uppercase tracking-[0.18em] transition-colors hover:bg-[#F5EFE5]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8C3A5] cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D8C3A5]/45 bg-[#F5EFE5]/10">
            {isPlaying ? (
              <Pause className="h-3 w-3 text-[#D8C3A5]" strokeWidth={2} />
            ) : (
              <Play className="h-3 w-3 text-[#D8C3A5] translate-x-[0.5px]" strokeWidth={2} />
            )}
          </span>
          <span className="hidden sm:inline pr-0.5">
            {isPlaying ? 'Pause' : 'Music'}
          </span>
        </button>

        <span aria-hidden="true" className="h-4 w-px bg-[#D8C3A5]/25" />

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
          aria-pressed={isMuted}
          className="flex h-[38px] w-[38px] items-center justify-center rounded-full text-[#D8C3A5] transition-colors hover:bg-[#F5EFE5]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8C3A5] cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4 text-[#D8C3A5]/70" strokeWidth={1.8} />
          ) : (
            <Volume2 className="h-4 w-4 text-[#D8C3A5]" strokeWidth={1.8} />
          )}
        </button>
      </motion.div>
    </>
  );
});

export default MusicPlayer;
