import { useState, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Intro from './components/Intro';
import Hero from './components/Hero';
import Memories from './components/Memories';
import Timeline from './components/Timeline';
import BirthdayLetter from './components/BirthdayLetter';
import SpecialCards from './components/SpecialCards';
import FinalSurprise from './components/FinalSurprise';
import MusicPlayer from './components/MusicPlayer';
import { SITE_CONFIG } from './data/memories';

const NAV_LINKS = [
  { href: '#memories', label: 'Memories' },
  { href: '#journey', label: 'Journey' },
  { href: '#letter', label: 'Letter' },
  { href: '#special', label: 'Special' },
  { href: '#surprise', label: 'Surprise' },
];

export default function App() {
  const [giftOpened, setGiftOpened] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [audioStartSignal, setAudioStartSignal] = useState(0);

  const handleOpenGift = () => {
    setGiftOpened(true);
    setAudioStartSignal((n) => n + 1);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    if (!giftOpened) return;
    const onScroll = () => {
      setShowNav(window.scrollY > window.innerHeight * 0.55);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [giftOpened]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5EFE5] text-[#26364A]">
        {/* Section 1: Full-screen Cinematic Introduction */}
        <AnimatePresence mode="wait">
          {!giftOpened && <Intro onOpen={handleOpenGift} />}
        </AnimatePresence>

        {/* Main Birthday Experience (revealed only after opening the gift) */}
        {giftOpened && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Subtle Floating Editorial Header */}
            <header
              className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${
                showNav
                  ? 'translate-y-0 opacity-100 bg-[#F5EFE5]/90 backdrop-blur-md border-b border-[#D8C3A5]/50 shadow-[0_6px_24px_-16px_rgba(38,54,74,0.2)]'
                  : '-translate-y-4 opacity-0 pointer-events-none'
              }`}
            >
              <nav
                aria-label="Primary birthday navigation"
                className="mx-auto flex max-w-6xl items-center justify-between px-6 sm:px-10 h-14"
              >
                <a
                  href="#hero"
                  className="font-serif italic text-lg text-[#26364A] whitespace-nowrap"
                >
                  For {SITE_CONFIG.brotherName}
                </a>
                <ul className="hidden md:flex items-center gap-7 text-[11px] uppercase tracking-[0.24em] text-[#26364A]/72">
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
                  href="#surprise"
                  className="md:hidden text-[11px] uppercase tracking-[0.22em] text-[#8B5E5E]"
                >
                  Make a Wish
                </a>
              </nav>
            </header>

            <main>
              {/* Section 2: Birthday Hero */}
              <Hero />

              {/* Section 3: 13 Beautiful Memories + Full-Screen Lightbox */}
              <Memories />

              {/* Section 4: Our Journey Timeline */}
              <Timeline />

              {/* Section 5: A Letter From My Heart */}
              <BirthdayLetter />

              {/* Section 6: Why You Are Special */}
              <SpecialCards />

              {/* Section 7: Final Birthday Surprise */}
              <FinalSurprise />
            </main>

            {/* Optional Background Music Control (never autoplays before click) */}
            <MusicPlayer autoStartSignal={audioStartSignal} />
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
}
