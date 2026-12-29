import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Download,
  Pause,
  Play,
  X,
} from 'lucide-react';
import {
  VIDEO_REELS,
  type VideoCategory,
  type VideoReel,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface VideosViewProps {
  onBackHome: () => void;
  onOpenInstall: () => void;
}

const CATEGORIES: VideoCategory[] = [
  'All',
  'BI Walkthroughs',
  'Ads Creative',
  'Automation',
  'Behind the Scenes',
];

const SAVED_STORAGE_KEY = 'rohith_saved_videos_v1';

const formatSeconds = (sec: number) => {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const VideosView: React.FC<VideosViewProps> = ({
  onBackHome,
  onOpenInstall,
}) => {
  const [category, setCategory] = useState<VideoCategory>('All');
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [activeReel, setActiveReel] = useState<VideoReel | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedIds]);

  useEffect(() => {
    if (!activeReel || !isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= activeReel.durationSeconds) {
          setIsPlaying(false);
          return activeReel.durationSeconds;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeReel, isPlaying]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeReel) {
        setActiveReel(null);
        setIsPlaying(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeReel]);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredReels = useMemo(() => {
    return VIDEO_REELS.filter((reel) => {
      if (category !== 'All' && reel.category !== category) return false;
      if (savedOnly && !savedIds.includes(reel.id)) return false;
      return true;
    });
  }, [category, savedOnly, savedIds]);

  const openReel = (reel: VideoReel) => {
    setActiveReel(reel);
    setElapsedSec(0);
    setIsPlaying(true);
  };

  const jumpToTimestamp = (timeStr: string) => {
    const [m, s] = timeStr.split(':').map(Number);
    if (!Number.isNaN(m) && !Number.isNaN(s)) {
      setElapsedSec(m * 60 + s);
      setIsPlaying(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
      <div className="flex flex-col gap-6 pb-8 border-b border-[#C8C5CB]/35">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#47464B] hover:text-[#1C1B1C] transition-colors w-fit cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to portfolio</span>
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#47464B] mb-2">
              Creator Feed · Founder Reels &amp; Walkthroughs
            </p>
            <h1
              className="text-[#1C1B1C] font-medium text-balance"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                lineHeight: '1.08',
                letterSpacing: '-0.02em',
              }}
            >
              Videos, breakdowns <em className="italic font-normal">&amp; studio notes.</em>
            </h1>
            <p className="mt-3 text-[16px] text-[#47464B] max-w-2xl leading-[1.55]">
              Practical teardowns covering paid ad creative testing, BI dashboard engineering, and
              automated lead systems. Bookmark episodes to revisit later.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenInstall}
            className="self-start lg:self-auto inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap shrink-0 hover:scale-[1.02] transition-transform cursor-pointer"
          >
            <span>Install the app</span>
            <Download className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div
            role="group"
            aria-label="Filter videos by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1EDE9] rounded-xl"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-white text-[#1C1B1C] shadow-xs'
                    : 'text-[#47464B] hover:text-[#1C1B1C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSavedOnly((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
              savedOnly
                ? 'bg-black text-white border-black'
                : 'bg-white text-[#1C1B1C] border-[#C8C5CB]/60 hover:bg-[#F7F4F1]'
            }`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${savedOnly ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
            <span>Saved ({savedIds.length})</span>
          </button>
        </div>
      </div>

      {/* Video Grid */}
      {filteredReels.length === 0 ? (
        <div className="my-16 text-center bg-white border border-[#C8C5CB]/45 rounded-2xl p-10">
          <p
            className="text-[24px] text-[#1C1B1C]"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            No saved reels in this category yet.
          </p>
          <p className="mt-2 text-sm text-[#47464B]">
            Bookmark any video walkthrough to build your personal watchlist.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setSavedOnly(false);
            }}
            className="mt-5 px-5 py-2.5 rounded-full bg-black text-white text-sm font-bold cursor-pointer"
          >
            Show all videos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-10">
          {filteredReels.map((reel) => {
            const isSaved = savedIds.includes(reel.id);
            return (
              <article
                key={reel.id}
                className="bg-white border border-[#C8C5CB]/45 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs group"
              >
                <div>
                  <div className="relative overflow-hidden bg-[#F1EDE9]">
                    <SafeImage
                      src={reel.thumbnail}
                      alt={reel.title}
                      className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackLabel={reel.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
                    <button
                      type="button"
                      onClick={() => openReel(reel)}
                      aria-label={`Play ${reel.title}`}
                      className="absolute inset-0 flex items-center justify-center cursor-pointer"
                    >
                      <span className="w-14 h-14 rounded-full bg-white text-[#1C1B1C] flex items-center justify-center shadow-xl transition-transform duration-200 group-hover:scale-105">
                        <Play className="w-6 h-6 ml-0.5 fill-current" aria-hidden="true" />
                      </span>
                    </button>
                    <span className="absolute bottom-3 right-3 text-xs font-bold text-white tabular-nums tracking-wide">
                      {reel.duration}
                    </span>
                  </div>

                  <div className="p-6 pb-4">
                    <div className="flex items-center gap-2 text-xs text-[#47464B] mb-2">
                      <span className="font-bold text-[#1C1B1C]">{reel.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{reel.published}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{reel.views} views</span>
                    </div>

                    <h2
                      className="text-[24px] leading-snug text-[#1C1B1C] font-medium"
                      style={{ fontFamily: 'var(--font-headline)' }}
                    >
                      {reel.title}
                    </h2>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[#47464B]">
                      {reel.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#C8C5CB]/30 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => openReel(reel)}
                    className="text-sm font-bold text-[#1C1B1C] underline underline-offset-4 decoration-[#C8C5CB] hover:decoration-black cursor-pointer"
                  >
                    Open breakdown
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSaved(reel.id)}
                    aria-label={isSaved ? 'Remove bookmark' : 'Bookmark video'}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-[#D9F99D] text-[#1C1B1C]'
                        : 'text-[#47464B] hover:bg-[#F7F4F1] hover:text-[#1C1B1C]'
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Interactive Reel Player Lightbox */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reel-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => {
            setActiveReel(null);
            setIsPlaying(false);
          }}
        >
          <div
            className="bg-white border border-[#C8C5CB]/60 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Preview Stage */}
            <div className="relative bg-black">
              <SafeImage
                src={activeReel.thumbnail}
                alt={activeReel.title}
                className={`w-full h-64 sm:h-80 object-cover transition-opacity duration-300 ${
                  isPlaying ? 'opacity-80' : 'opacity-65'
                }`}
                fallbackLabel={activeReel.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30" />

              <button
                type="button"
                onClick={() => {
                  setActiveReel(null);
                  setIsPlaying(false);
                }}
                aria-label="Close video player"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 text-[#1C1B1C] flex items-center justify-center shadow-md hover:bg-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Center Play/Pause Toggle */}
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white text-[#1C1B1C] flex items-center justify-center shadow-2xl hover:scale-105 transition-transform cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="w-6 h-6 ml-0.5 fill-current" aria-hidden="true" />
                )}
              </button>

              {/* Scrubber Bar */}
              <div className="absolute bottom-0 inset-x-0 p-4 flex items-center gap-3 text-white text-xs">
                <span className="tabular-nums font-bold w-11">{formatSeconds(elapsedSec)}</span>
                <input
                  type="range"
                  min={0}
                  max={activeReel.durationSeconds}
                  value={elapsedSec}
                  aria-label="Playback progress"
                  onChange={(e) => setElapsedSec(Number(e.target.value))}
                  className="flex-1 accent-[#D9F99D] cursor-pointer"
                />
                <span className="tabular-nums w-11 text-right">{activeReel.duration}</span>
              </div>
            </div>

            {/* Details & Chapters */}
            <div className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-xs text-[#47464B] mb-1">
                    {activeReel.category} · {activeReel.published} · {activeReel.views} views
                  </p>
                  <h3
                    id="reel-modal-title"
                    className="text-[26px] leading-snug text-[#1C1B1C] font-medium"
                    style={{ fontFamily: 'var(--font-headline)' }}
                  >
                    {activeReel.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSaved(activeReel.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold cursor-pointer ${
                    savedIds.includes(activeReel.id)
                      ? 'bg-[#D9F99D] text-[#1C1B1C]'
                      : 'bg-[#F7F4F1] text-[#1C1B1C] hover:bg-[#EBE7E2]'
                  }`}
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${
                      savedIds.includes(activeReel.id) ? 'fill-current' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>{savedIds.includes(activeReel.id) ? 'Saved' : 'Save episode'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#C8C5CB]/30">
                <div>
                  <h4 className="text-xs font-bold text-[#47464B] tracking-wide mb-3">
                    Chapters
                  </h4>
                  <div className="space-y-2">
                    {activeReel.chapters.map((chapter) => (
                      <button
                        key={chapter.time}
                        type="button"
                        onClick={() => jumpToTimestamp(chapter.time)}
                        className="w-full text-left flex items-start gap-3 p-2 rounded-lg hover:bg-[#F7F4F1] transition-colors cursor-pointer"
                      >
                        <span
                          className="text-xs font-bold text-[#1C1B1C] tabular-nums shrink-0 mt-0.5"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {chapter.time}
                        </span>
                        <span className="text-sm text-[#47464B]">{chapter.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#47464B] tracking-wide mb-3">
                    Key Takeaways
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#1C1B1C]">
                    {activeReel.takeaways.map((tip, i) => (
                      <li key={i} className="leading-snug flex gap-2">
                        <span className="text-xs font-bold text-[#77767B] tabular-nums mt-0.5">
                          0{i + 1}.
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
