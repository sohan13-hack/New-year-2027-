import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FastForward,
  Music,
  RotateCcw,
  Sparkles,
  VolumeX,
} from 'lucide-react';
import { rewindSynth } from './audio/rewindSynth';
import { PartyCanvas } from './components/PartyCanvas';
import {
  EspanaTrophySticker,
  GiftBoxSticker,
  GoldenBootSticker,
  HussKidSticker,
  SixSevenSeesawSticker,
} from './components/RewindStickers';
import { saveGreetingCardAsImage } from './utils/cardImageExport';

interface TimeRemaining {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  is2027: boolean;
}

const TARGET_2027_MS = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();

function computeTimeRemaining(): TimeRemaining {
  const diff = TARGET_2027_MS - Date.now();
  if (diff <= 0) {
    return {
      totalMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      is2027: true,
    };
  }
  const totalSecs = Math.floor(diff / 1000);
  return {
    totalMs: diff,
    days: Math.floor(totalSecs / 86400),
    hours: Math.floor((totalSecs % 86400) / 3600),
    minutes: Math.floor((totalSecs % 3600) / 60),
    seconds: totalSecs % 60,
    is2027: false,
  };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

const SLIDE_WORLDS = [
  {
    id: 'cover',
    label: 'Cover',
    bgClass: 'bg-gradient-to-br from-[#140D33] via-[#2C1158] to-[#190A2E]',
    glowClass: 'bg-[radial-gradient(circle_at_25%_20%,rgba(255,77,141,0.34),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(163,230,53,0.18),transparent_45%)]',
    accentBar: 'bg-[#FF4D8D]',
  },
  {
    id: 'huss',
    label: 'Huss Huss',
    bgClass: 'bg-gradient-to-br from-[#0E172E] via-[#1C174A] to-[#2B142C]',
    glowClass: 'bg-[radial-gradient(circle_at_75%_25%,rgba(255,107,53,0.32),transparent_48%),radial-gradient(circle_at_20%_75%,rgba(56,189,248,0.22),transparent_46%)]',
    accentBar: 'bg-[#FF6B35]',
  },
  {
    id: 'six-seven',
    label: 'Six Seven',
    bgClass: 'bg-gradient-to-br from-[#082228] via-[#131742] to-[#210D3E]',
    glowClass: 'bg-[radial-gradient(circle_at_25%_30%,rgba(52,211,153,0.28),transparent_48%),radial-gradient(circle_at_80%_70%,rgba(255,209,102,0.22),transparent_46%)]',
    accentBar: 'bg-[#34D399]',
  },
  {
    id: 'espana',
    label: 'España',
    bgClass: 'bg-gradient-to-br from-[#420714] via-[#680C1A] to-[#290714]',
    glowClass: 'bg-[radial-gradient(circle_at_50%_22%,rgba(255,209,102,0.32),transparent_48%),radial-gradient(circle_at_80%_80%,rgba(239,35,60,0.35),transparent_45%)]',
    accentBar: 'bg-[#FFD166]',
  },
  {
    id: 'mbappe',
    label: 'Mbappé',
    bgClass: 'bg-gradient-to-br from-[#091338] via-[#141D54] to-[#241142]',
    glowClass: 'bg-[radial-gradient(circle_at_70%_25%,rgba(251,191,36,0.28),transparent_48%),radial-gradient(circle_at_25%_80%,rgba(56,189,248,0.24),transparent_46%)]',
    accentBar: 'bg-[#38BDF8]',
  },
  {
    id: 'finale',
    label: '2027 Finale',
    bgClass: 'bg-gradient-to-br from-[#09091F] via-[#1B1045] to-[#2B0E3B]',
    glowClass: 'bg-[radial-gradient(circle_at_25%_25%,rgba(167,139,250,0.3),transparent_48%),radial-gradient(circle_at_78%_75%,rgba(255,77,141,0.24),transparent_46%)]',
    accentBar: 'bg-[#A78BFA]',
  },
];

export default function App() {
  const initialParams = useMemo(() => {
    if (typeof window === 'undefined') return { to: '', from: '' };
    const params = new URLSearchParams(window.location.search);
    return {
      to: (params.get('to') || '').slice(0, 48),
      from: (params.get('from') || '').slice(0, 48),
    };
  }, []);

  const [receiverName, setReceiverName] = useState(initialParams.to);
  const [senderName, setSenderName] = useState(initialParams.from);
  const [slideIndex, setSlideIndex] = useState(0);
  const [giftOpening, setGiftOpening] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [editingNames, setEditingNames] = useState(false);

  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() => computeTimeRemaining());
  const [previewCelebration, setPreviewCelebration] = useState(false);

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const prevTickSecondRef = useRef<number | null>(null);
  const fanfareFiredRef = useRef(false);

  const displayReceiver = receiverName.trim() || 'Friend';
  const displaySender = senderName.trim() || 'Your Friend';
  const isCelebrating2027 = timeLeft.is2027 || previewCelebration;
  const currentWorld = SLIDE_WORLDS[slideIndex];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    return () => {
      rewindSynth.dispose();
    };
  }, []);

  // Keep query params synced cleanly for Copy link
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (receiverName.trim()) {
      url.searchParams.set('to', receiverName.trim());
    } else {
      url.searchParams.delete('to');
    }
    if (senderName.trim()) {
      url.searchParams.set('from', senderName.trim());
    } else {
      url.searchParams.delete('from');
    }
    window.history.replaceState({}, '', url.toString());
  }, [receiverName, senderName]);

  // Countdown timer
  useEffect(() => {
    const updateTimer = () => {
      const next = computeTimeRemaining();
      setTimeLeft(next);

      const secs = Math.ceil(next.totalMs / 1000);
      if (
        !next.is2027 &&
        secs <= 10 &&
        secs >= 1 &&
        prevTickSecondRef.current !== secs
      ) {
        prevTickSecondRef.current = secs;
        if (rewindSynth.getEnabled()) {
          rewindSynth.playCountdownTick(secs);
        }
      }

      if (next.is2027 && !fanfareFiredRef.current) {
        fanfareFiredRef.current = true;
        if (rewindSynth.getEnabled()) {
          rewindSynth.playMidnightFanfare();
        }
      }
    };

    updateTimer();
    const id = window.setInterval(updateTimer, 250);
    return () => window.clearInterval(id);
  }, []);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(SLIDE_WORLDS.length - 1, nextIndex));
      if (clamped === slideIndex) return;
      setSlideIndex(clamped);
      if (rewindSynth.getEnabled()) {
        if (clamped === 5 && isCelebrating2027) {
          rewindSynth.playMidnightFanfare();
        } else {
          rewindSynth.playSlidePop();
        }
      }
    },
    [slideIndex, isCelebrating2027]
  );

  const handleOpenGift = useCallback(() => {
    if (giftOpening) return;
    setGiftOpening(true);
    if (rewindSynth.getEnabled()) {
      rewindSynth.playGiftOpen();
    }
    window.setTimeout(
      () => {
        setGiftOpening(false);
        setSlideIndex(1);
      },
      reducedMotion ? 80 : 480
    );
  }, [giftOpening, reducedMotion]);

  const handleNext = useCallback(() => {
    if (slideIndex === 0) {
      handleOpenGift();
    } else if (slideIndex < SLIDE_WORLDS.length - 1) {
      goToSlide(slideIndex + 1);
    }
  }, [slideIndex, handleOpenGift, goToSlide]);

  const handlePrev = useCallback(() => {
    if (slideIndex > 0) {
      goToSlide(slideIndex - 1);
    }
  }, [slideIndex, goToSlide]);

  const handleSkip = useCallback(() => {
    setGiftOpening(false);
    goToSlide(SLIDE_WORLDS.length - 1);
  }, [goToSlide]);

  const handleReplay = useCallback(() => {
    setGiftOpening(false);
    setPreviewCelebration(false);
    goToSlide(0);
  }, [goToSlide]);

  const handleToggleSound = useCallback(() => {
    const next = !soundOn;
    setSoundOn(next);
    rewindSynth.setEnabled(next);
    if (next && slideIndex === 5 && isCelebrating2027) {
      rewindSynth.playMidnightFanfare();
    }
  }, [soundOn, slideIndex, isCelebrating2027]);

  const handleCopyLink = useCallback(async () => {
    const url = new URL(window.location.href);
    if (receiverName.trim()) url.searchParams.set('to', receiverName.trim());
    if (senderName.trim()) url.searchParams.set('from', senderName.trim());
    const shareUrl = url.toString();

    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2600);
  }, [receiverName, senderName]);

  const handleSaveImage = useCallback(() => {
    saveGreetingCardAsImage({
      receiverName: displayReceiver,
      senderName: displaySender,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  }, [displayReceiver, displaySender]);

  const handleFireworkBurstSound = useCallback(() => {
    if (rewindSynth.getEnabled()) {
      rewindSynth.playFireworkBurst();
    }
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  // Swipe handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    // Horizontal swipe threshold (ignore vertical scrolling)
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  // Tap left/right screen edge navigation (safe around interactive elements)
  const handleStageTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, input, label, form, a')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / Math.max(rect.width, 1);
    if (xRatio < 0.28) {
      handlePrev();
    } else if (xRatio > 0.72) {
      handleNext();
    }
  };

  const canvasMode =
    slideIndex === 5 && isCelebrating2027
      ? 'fireworks'
      : slideIndex === 3
        ? 'espana'
        : 'ambient';

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={handleStageTap}
      className={`relative min-h-[100dvh] w-full overflow-hidden transition-colors duration-500 ${currentWorld.bgClass}`}
    >
      {/* Dynamic Per-Slide Ambient Color World Glow */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-500 ${currentWorld.glowClass}`}
      />

      {/* Confetti & Finale Fireworks Canvas */}
      <PartyCanvas
        mode={canvasMode}
        reducedMotion={reducedMotion}
        onFireworkBurst={handleFireworkBurstSound}
      />

      {/* Compact Top Story Progress Bars & Header (<= 14% mobile height) */}
      <header className="fixed top-0 left-0 right-0 z-40 px-3 pt-2.5 pb-2 sm:px-6">
        <div className="mx-auto max-w-2xl space-y-2">
          {/* Story Progress Bars */}
          <nav aria-label="Story slides" className="grid grid-cols-6 gap-1.5">
            {SLIDE_WORLDS.map((world, idx) => {
              const isPast = idx < slideIndex;
              const isCurrent = idx === slideIndex;
              return (
                <button
                  key={world.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${world.label}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className="py-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded"
                >
                  <span className="block h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                    <span
                      className={`block h-full rounded-full transition-all duration-300 ${
                        isCurrent
                          ? `w-full ${world.accentBar}`
                          : isPast
                            ? 'w-full bg-white/90'
                            : 'w-0 bg-transparent'
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Top Action Bar */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-display text-sm sm:text-base font-bold text-white whitespace-nowrap">
                2026 Funny Rewind
              </span>
              <span className="text-xs font-medium text-white/65 whitespace-nowrap">
                · {slideIndex + 1}/{SLIDE_WORLDS.length}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleToggleSound}
                aria-pressed={soundOn}
                className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-transform duration-150 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                  soundOn
                    ? 'bg-[#34D399] text-[#064E3B] shadow-md'
                    : 'bg-white/10 border border-white/20 text-white hover:bg-white/15'
                }`}
              >
                {soundOn ? <Music className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{soundOn ? 'Sound On' : 'Sound Off'}</span>
              </button>

              {slideIndex < SLIDE_WORLDS.length - 1 ? (
                <button
                  type="button"
                  onClick={handleSkip}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 bg-[#FFD166] text-[#140D33] hover:brightness-105 active:scale-[0.94] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Skip</span>
                  <FastForward className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReplay}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-white/10 border border-white/20 text-white hover:bg-white/15 active:scale-[0.94] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Story Stage */}
      <main className="relative z-20 min-h-[100dvh] flex flex-col items-center justify-center px-4 pt-24 pb-24">
        <div
          key={currentWorld.id}
          className="w-full max-w-lg mx-auto animate-slide-in"
        >
          {/* SLIDE 1: COVER */}
          {slideIndex === 0 && (
            <section className="text-center space-y-5">
              <div className="inline-block -rotate-2 bg-[#A3E635] text-[#140D33] font-display font-bold text-xs sm:text-sm px-3.5 py-1 rounded-xl border-2 border-white sticker-badge">
                DEC 31, 2026 EDITION
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
                Your 2026 Rewind is ready.
              </h1>

              <div className="py-1">
                <button
                  type="button"
                  onClick={handleOpenGift}
                  aria-label="Tap to open your 2026 Rewind gift box"
                  className="inline-block cursor-pointer animate-gift-wobble hover:scale-105 active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-3xl"
                >
                  <GiftBoxSticker isOpening={giftOpening} />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleOpenGift();
                }}
                className="rewind-glass rounded-3xl p-5 sm:p-6 text-left space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="block text-xs font-semibold text-slate-200">
                      Receiver’s name
                    </span>
                    <input
                      type="text"
                      value={receiverName}
                      onChange={(e) => setReceiverName(e.target.value)}
                      placeholder="e.g., Sam"
                      maxLength={48}
                      className="w-full min-h-[44px] rounded-xl bg-[#0C0924]/80 border border-white/20 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FF4D8D] focus:ring-2 focus:ring-[#FF4D8D]/30"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="block text-xs font-semibold text-slate-200">
                      Sender’s name
                    </span>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g., Jordan"
                      maxLength={48}
                      className="w-full min-h-[44px] rounded-xl bg-[#0C0924]/80 border border-white/20 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FF4D8D] focus:ring-2 focus:ring-[#FF4D8D]/30"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[50px] rounded-2xl bg-gradient-to-r from-[#FF4D8D] via-[#FF6B35] to-[#FFD166] text-[#140D33] font-display font-bold text-lg tracking-tight shadow-[0_6px_0_rgba(15,10,36,0.5)] hover:brightness-105 active:translate-y-0.5 active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Tap to open
                </button>
              </form>
            </section>
          )}

          {/* SLIDE 2: HUSS HUSS */}
          {slideIndex === 1 && (
            <section className="text-center space-y-6">
              <div className="inline-block rotate-2 bg-[#FF6B35] text-white font-display font-bold text-sm px-4 py-1 rounded-xl border-2 border-white sticker-badge">
                CHAPTER 01 · HUSS HUSS
              </div>

              <div className="rewind-glass rounded-3xl p-6 sm:p-8 space-y-5">
                <HussKidSticker />

                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                  “Everyone’s partying. Me: huss huss huss.”
                </h2>
                <p className="text-sm sm:text-base text-slate-200">
                  Zero days off—even when the whole neighborhood turned into a New Year block party.
                </p>
              </div>
            </section>
          )}

          {/* SLIDE 3: SIX SEVEN */}
          {slideIndex === 2 && (
            <section className="text-center space-y-6">
              <div className="inline-block -rotate-2 bg-[#34D399] text-[#064E3B] font-display font-bold text-sm px-4 py-1 rounded-xl border-2 border-white sticker-badge">
                CHAPTER 02 · THE VIBE
              </div>

              <div className="rewind-glass rounded-3xl p-6 sm:p-8 space-y-5">
                <SixSevenSeesawSticker />

                <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
                  2026 explained: 6... 7.
                </h2>
                <p className="text-sm sm:text-base text-slate-200">
                  All year long, no explanation needed—just balanced vibes swinging back and forth.
                </p>
              </div>
            </section>
          )}

          {/* SLIDE 4: ESPAÑA */}
          {slideIndex === 3 && (
            <section className="text-center space-y-6">
              <div className="inline-block rotate-1 bg-[#EF233C] text-white font-display font-bold text-sm px-4 py-1 rounded-xl border-2 border-white sticker-badge">
                CHAPTER 03 · ESPAÑA
              </div>

              <div className="rewind-glass rounded-3xl p-6 sm:p-8 space-y-5">
                <EspanaTrophySticker />

                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FFD166] leading-tight">
                  Spain beat Argentina 1-0 in the World Cup final.
                </h2>
                <p className="text-sm sm:text-base text-slate-100">
                  Red and yellow confetti rained down on the biggest night of football in 2026.
                </p>
              </div>
            </section>
          )}

          {/* SLIDE 5: MBAPPÉ */}
          {slideIndex === 4 && (
            <section className="text-center space-y-6">
              <div className="inline-block -rotate-2 bg-[#38BDF8] text-[#091338] font-display font-bold text-sm px-4 py-1 rounded-xl border-2 border-white sticker-badge">
                CHAPTER 04 · MBAPPÉ
              </div>

              <div className="rewind-glass rounded-3xl p-6 sm:p-8 space-y-5">
                <GoldenBootSticker />

                <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                  France came 4th. Mbappé still left with the Golden Boot. 10 goals!
                </h2>
                <p className="text-sm sm:text-base text-slate-200">
                  Proof that even when the bracket goes sideways, you can still walk away with the hardware.
                </p>
              </div>
            </section>
          )}

          {/* SLIDE 6: FINALE */}
          {slideIndex === 5 && (
            <section className="text-center space-y-5">
              <div className="rewind-glass rounded-3xl p-6 sm:p-8 space-y-6">
                {!isCelebrating2027 ? (
                  <>
                    <div className="space-y-2">
                      <p className="text-xs sm:text-sm font-bold text-[#FFD166] tracking-wide">
                        MIDNIGHT COUNTDOWN · LOCAL TIME
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                        Hold tight, {displayReceiver}—2027 is loading!
                      </h2>
                    </div>

                    <div
                      role="timer"
                      aria-live="off"
                      className="grid grid-cols-4 gap-2 sm:gap-3"
                    >
                      {[
                        { label: 'Days', value: pad2(timeLeft.days), color: 'text-[#A78BFA]' },
                        { label: 'Hours', value: pad2(timeLeft.hours), color: 'text-[#FF4D8D]' },
                        { label: 'Mins', value: pad2(timeLeft.minutes), color: 'text-[#FFD166]' },
                        { label: 'Secs', value: pad2(timeLeft.seconds), color: 'text-[#34D399]' },
                      ].map((u) => (
                        <div
                          key={u.label}
                          className="rounded-2xl bg-[#0C0924]/80 border border-white/15 py-3.5 px-1.5"
                        >
                          <div className={`font-mono-tabular text-2xl sm:text-4xl font-bold ${u.color}`}>
                            {u.value}
                          </div>
                          <div className="mt-1 text-[11px] font-semibold text-slate-300">
                            {u.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setPreviewCelebration(true);
                        if (rewindSynth.getEnabled()) {
                          rewindSynth.playMidnightFanfare();
                        }
                      }}
                      className="w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-[#FF4D8D] via-[#A78BFA] to-[#34D399] text-[#0C0924] font-display font-bold text-base inline-flex items-center justify-center gap-2 shadow-[0_6px_0_rgba(12,9,36,0.45)] hover:brightness-105 active:scale-[0.97] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Pop Midnight Fireworks Now</span>
                    </button>
                  </>
                ) : (
                  <>
                    <div className="space-y-3">
                      <div className="inline-block -rotate-2 bg-[#FF4D8D] text-white font-display font-bold text-xs sm:text-sm px-4 py-1 rounded-xl border-2 border-white sticker-badge">
                        WELCOME 2027!
                      </div>
                      <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight text-white">
                        Happy New Year 2027,{' '}
                        <span className="text-[#FFD166]">{displayReceiver}</span>!
                      </h2>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-[#34D399]">
                        Less huss, more party.
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-slate-200 pt-1">
                        Sent with chaos & love from <span className="text-[#FF8E8E]">{displaySender}</span>
                      </p>
                    </div>

                    {!timeLeft.is2027 && previewCelebration && (
                      <button
                        type="button"
                        onClick={() => setPreviewCelebration(false)}
                        className="text-xs font-medium text-slate-300 underline underline-offset-4 hover:text-white"
                      >
                        Back to live countdown
                      </button>
                    )}
                  </>
                )}

                {/* Copy Link & Save as Image Buttons */}
                <div className="pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="min-h-[46px] px-4 py-2.5 rounded-2xl bg-white/10 border border-white/20 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-white/15 active:scale-[0.96] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-4 h-4 text-[#34D399]" />
                        <span>Link copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#FFD166]" />
                        <span>Copy link</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveImage}
                    className="min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#FFD166] text-[#140D33] font-display font-bold text-sm inline-flex items-center justify-center gap-2 hover:brightness-105 active:scale-[0.96] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {savedNotice ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Saved PNG!</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Save as image</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Quick Name Customizer */}
                <div>
                  <button
                    type="button"
                    onClick={() => setEditingNames((p) => !p)}
                    className="text-xs font-medium text-slate-300 hover:text-white underline underline-offset-4"
                  >
                    {editingNames ? 'Done editing names' : 'Personalize names & share'}
                  </button>

                  {editingNames && (
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                      <label className="block space-y-1">
                        <span className="block text-xs font-medium text-slate-200">
                          Receiver’s name
                        </span>
                        <input
                          type="text"
                          value={receiverName}
                          onChange={(e) => setReceiverName(e.target.value)}
                          placeholder="e.g., Sam"
                          maxLength={48}
                          className="w-full min-h-[42px] rounded-xl bg-[#0C0924]/85 border border-white/20 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FFD166]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="block text-xs font-medium text-slate-200">
                          Sender’s name
                        </span>
                        <input
                          type="text"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="e.g., Jordan"
                          maxLength={48}
                          className="w-full min-h-[42px] rounded-xl bg-[#0C0924]/85 border border-white/20 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FFD166]"
                        />
                      </label>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Bottom Thumb-Zone Story Navigation (Slides 1..5) */}
      {slideIndex > 0 && (
        <footer className="fixed bottom-0 left-0 right-0 z-30 px-4 pb-4 pt-2 pointer-events-none">
          <div className="mx-auto max-w-lg flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="pointer-events-auto min-h-[44px] px-4 py-2 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-md text-white text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-white/20 active:scale-[0.94] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <span className="text-[11px] font-medium text-white/60 hidden sm:inline">
              Tap edges or swipe
            </span>

            {slideIndex < SLIDE_WORLDS.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="pointer-events-auto min-h-[44px] px-5 py-2 rounded-2xl bg-white text-[#140D33] font-display font-bold text-sm inline-flex items-center gap-1.5 shadow-lg hover:bg-amber-100 active:scale-[0.94] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReplay}
                className="pointer-events-auto min-h-[44px] px-4 py-2 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-md text-white text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-white/20 active:scale-[0.94] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Replay</span>
              </button>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}
