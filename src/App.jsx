import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Intro from './components/Intro';
import CelebrationIntro from './components/CelebrationIntro';
import CakeStage from './components/CakeStage';
import YesNoStage from './components/YesNoStage';
import GiftRevealStage from './components/GiftRevealStage';
import DarkRoomStage from './components/DarkRoomStage';
import CelebrationHero from './components/CelebrationHero';
import SpecialCards from './components/SpecialCards';
import BirthdayLetter from './components/BirthdayLetter';
import Memories from './components/Memories';
import Timeline from './components/Timeline';
import FinalSurprise from './components/FinalSurprise';
import MusicPlayer from './components/MusicPlayer';
import { SITE_CONFIG } from './data/memories';

const STAGE_ORDER = [
  'intro',
  'celebration-intro',
  'cake',
  'yesno',
  'gift',
  'darkroom',
];

const NAV_LINKS = [
  { href: '#celebration', label: 'Celebrate' },
  { href: '#special', label: 'Wishes' },
  { href: '#letter', label: 'Letter' },
  { href: '#memories', label: 'Memories' },
  { href: '#journey', label: 'Journey' },
  { href: '#surprise', label: 'Finale' },
];

export default function App() {
  const [stage, setStage] = useState('intro');
  const [showNav, setShowNav] = useState(false);
  const [experienceKey, setExperienceKey] = useState(0);
  const musicRef = useRef(null);

  const stageIndex = STAGE_ORDER.indexOf(stage);

  const goToStage = (nextStage) => {
    setStage(nextStage);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleStartFromIntro = () => {
    // Music stays quiet until the cake is cut
    goToStage('celebration-intro');
  };

  const handleCakeCut = () => {
    musicRef.current?.startMusic();
  };

  const handleRestartAll = () => {
    musicRef.current?.stopMusic();
    setExperienceKey((k) => k + 1);
    setShowNav(false);
    setStage('intro');
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    if (stage !== 'full') {
      setShowNav(false);
      return;
    }
    const onScroll = () => {
      setShowNav(window.scrollY > window.innerHeight * 0.55);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [stage]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5EFE5] text-[#26364A] overflow-x-clip">
        {/* Subtle progress indicator during interactive opening stages */}
        {stage !== 'full' && stageIndex >= 0 && (
          <div
            aria-label={`Step ${stageIndex + 1} of ${STAGE_ORDER.length}`}
            className="pointer-events-none fixed top-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2"
          >
            {STAGE_ORDER.map((id, i) => (
              <span
                key={id}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === stageIndex
                    ? 'w-6 bg-[#B69A65]'
                    : i < stageIndex
                      ? 'w-1.5 bg-[#B69A65]/65'
                      : stage === 'celebration-intro' || stage === 'yesno'
                        ? 'w-1.5 bg-[#26364A]/20'
                        : 'w-1.5 bg-[#F5EFE5]/28'
                }`}
              />
            ))}
          </div>
        )}

        {/* Interactive Opening Sequence (Stages 1–8) */}
        <AnimatePresence mode="wait">
          {stage === 'intro' && (
            <Intro key={`intro-${experienceKey}`} onContinue={handleStartFromIntro} />
          )}

          {stage === 'celebration-intro' && (
            <CelebrationIntro
              key={`cel-intro-${experienceKey}`}
              onContinue={() => goToStage('cake')}
            />
          )}

          {stage === 'cake' && (
            <CakeStage
              key={`cake-${experienceKey}`}
              onCakeCut={handleCakeCut}
              onContinue={() => goToStage('yesno')}
            />
          )}

          {stage === 'yesno' && (
            <YesNoStage
              key={`yesno-${experienceKey}`}
              onYes={() => goToStage('gift')}
            />
          )}

          {stage === 'gift' && (
            <GiftRevealStage
              key={`gift-${experienceKey}`}
              onContinue={() => goToStage('darkroom')}
            />
          )}

          {stage === 'darkroom' && (
            <DarkRoomStage
              key={`darkroom-${experienceKey}`}
              onLightsComplete={() => goToStage('full')}
            />
          )}
        </AnimatePresence>

        {/* Full Birthday Celebration Experience (Stages 9–12) */}
        {stage === 'full' && (
          <motion.div
            key={`full-${experienceKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Floating editorial navigation bar */}
            <header
              className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
                showNav
                  ? 'translate-y-0 opacity-100 bg-[#F5EFE5]/92 backdrop-blur-md border-b border-[#D8C3A5]/50 shadow-[0_6px_24px_-16px_rgba(38,54,74,0.2)]'
                  : '-translate-y-4 opacity-0 pointer-events-none'
              }`}
            >
              <nav
                aria-label="Primary birthday navigation"
                className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-10 h-14"
              >
                <a
                  href="#celebration"
                  className="font-serif italic text-lg text-[#26364A] whitespace-nowrap"
                >
                  For {SITE_CONFIG.brotherName}
                </a>
                <ul className="hidden md:flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-[#26364A]/72">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="transition-colors hover:text-[#8B5E5E]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href="#memories"
                  className="md:hidden text-[11px] uppercase tracking-[0.2em] text-[#8B5E5E]"
                >
                  13 Memories
                </a>
              </nav>
            </header>

            <main>
              {/* Stage 9: Full Birthday Celebration */}
              <CelebrationHero />

              {/* Stage 10a: Heartfelt Wishes Cards */}
              <SpecialCards />

              {/* Stage 10b: A Letter From My Heart */}
              <BirthdayLetter />

              {/* Stage 11a: All 13 Personal Photographs + Lightbox */}
              <Memories />

              {/* Stage 11b: Our Journey Timeline */}
              <Timeline />

              {/* Stage 12: Final Emotional Birthday Surprise + Restart */}
              <FinalSurprise onRestart={handleRestartAll} />
            </main>
          </motion.div>
        )}

        {/* Persistent Music Play/Pause & Mute Control (starts automatically on cake cut) */}
        <MusicPlayer ref={musicRef} />
      </div>
    </MotionConfig>
  );
}
