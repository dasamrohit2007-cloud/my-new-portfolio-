import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  AudioWaveform,
  BarChart3,
  Megaphone,
  Network,
  PlayCircle,
  Sparkles,
  Video,
  Zap,
} from 'lucide-react';
import { ASSETS, HERO_WORDS, ROLE_WORDS, type AppView } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onNavigateView: (view: AppView) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBooking,
  onNavigateView,
}) => {
  const [roleIdx, setRoleIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageTilt, setStageTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLE_WORDS.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStageTilt({ x, y });
  };

  const handleStageLeave = () => {
    setStageTilt({ x: 0, y: 0 });
  };

  const layerStyle = (depth: number): React.CSSProperties => ({
    transform: `translate3d(${stageTilt.x * depth}px, ${stageTilt.y * depth * 0.7}px, ${
      depth * 0.5
    }px) rotateY(${stageTilt.x * 4.5}deg) rotateX(${-stageTilt.y * 3.5}deg)`,
  });

  const currentRole = ROLE_WORDS[roleIdx];
  const currentHeroWord = HERO_WORDS[roleIdx % HERO_WORDS.length];

  return (
    <section id="about" className="relative overflow-x-clip pt-8 md:pt-12 pb-16 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative">
        {/* Top-Right Rotating Circular Badge */}
        <div
          className="hidden lg:flex absolute right-8 top-4 w-24 h-24 items-center justify-center select-none pointer-events-none"
          aria-hidden="true"
        >
          <svg viewBox="0 0 100 100" className="w-24 h-24 badge-spin text-[#1C1B1C]">
            <defs>
              <path
                id="heroBadgeCircle"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              />
            </defs>
            <text
              className="fill-current font-bold"
              style={{ fontSize: '8.5px', letterSpacing: '1.8px' }}
            >
              <textPath href="#heroBadgeCircle" startOffset="0%">
                FOUNDER • CONSULTANT • BUILDER •
              </textPath>
            </text>
          </svg>
          <Sparkles className="w-4 h-4 absolute text-[#1C1B1C]" strokeWidth={1.75} />
        </div>

        {/* Center Editorial Headline & Animated Words */}
        <div className="max-w-3xl mx-auto text-center relative z-20">
          <div className="inline-flex items-center gap-2 text-xs md:text-[13px] tracking-wide mb-4 word-reveal">
            <span className="text-[#47464B]">Dasam Rohith Pavan Kumar</span>
            <span className="text-[#77767B]" aria-hidden="true">
              ·
            </span>
            <span
              key={currentRole}
              className="font-bold text-[#1C1B1C] word-cycle-active min-w-[92px] text-left"
            >
              {currentRole}
            </span>
          </div>

          <h1
            className="text-[#1C1B1C] text-balance word-reveal font-medium"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.65rem, 5.4vw, 4.65rem)',
              lineHeight: '1.03',
              letterSpacing: '-0.025em',
            }}
          >
            Smarter growth
            <br />
            <em className="italic font-normal">for ambitious</em>{' '}
            <span
              key={currentHeroWord}
              className="italic font-normal inline-block word-cycle-active"
            >
              {currentHeroWord}
            </span>
          </h1>

          <p className="mt-5 text-[16px] md:text-[17px] leading-[1.6] text-[#47464B] max-w-xl mx-auto text-pretty word-reveal">
            Consultant &amp; founder turning{' '}
            <strong className="text-[#1C1B1C] font-bold">ads marketing</strong>,{' '}
            <strong className="text-[#1C1B1C] font-bold">BI dashboards</strong>,{' '}
            <strong className="text-[#1C1B1C] font-bold">automation</strong>, and{' '}
            <strong className="text-[#1C1B1C] font-bold">video</strong> into measurable scale.
          </p>

          {/* Primary & Secondary Hero CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:gap-4 word-reveal">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <span>Book a call</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('videos')}
              className="inline-flex items-center justify-center gap-2 bg-white text-[#1C1B1C] border border-[#C8C5CB]/70 px-6 py-3 rounded-full text-sm font-bold shadow-xs whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F7F4F1] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Watch videos</span>
            </button>
          </div>

          <blockquote
            className="mt-6 text-[19px] md:text-[22px] italic text-[#47464B] text-balance word-reveal"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            “Data without action is noise — automate the signal, and scale what works.”
          </blockquote>
        </div>

        {/* Central 3D Orbiting Stage */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          style={{
            transform: `rotateY(${stageTilt.x * 3}deg) rotateX(${-stageTilt.y * 2}deg)`,
          }}
          className="relative mt-10 md:mt-12 min-h-[430px] md:min-h-[540px] flex items-end justify-center perspective-stage transition-transform duration-200"
        >
          {/* Subtle Curved SVG Connector Lines */}
          <svg
            className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 1200 540"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 190 120 Q 260 280 460 270"
              stroke="#77767B"
              strokeOpacity="0.24"
              strokeWidth="1.5"
              className="connector-animated"
            />
            <path
              d="M 1010 155 Q 920 310 740 275"
              stroke="#77767B"
              strokeOpacity="0.24"
              strokeWidth="1.5"
              className="connector-animated"
            />
          </svg>

          {/* Floating Side Card Left */}
          <div
            style={layerStyle(22)}
            className="depth-layer hidden lg:block absolute left-4 xl:left-6 top-6 z-20 w-56 -rotate-6 hover:rotate-0"
          >
            <article className="bg-white/95 backdrop-blur-md border border-[#C8C5CB]/45 rounded-2xl p-4 shadow-lg">
              <div className="w-8 h-8 rounded-full bg-[#F7F4F1] flex items-center justify-center mb-2.5">
                <AudioWaveform className="w-4 h-4 text-[#1C1B1C]" aria-hidden="true" />
              </div>
              <h2 className="text-[16px] font-bold text-[#1C1B1C] leading-snug">
                Turn data into growth.
              </h2>
              <p className="mt-1 text-[14px] leading-snug text-[#47464B]">
                Ads, BI &amp; automation engineered to scale.
              </p>
            </article>
          </div>

          {/* Floating Side Card Right */}
          <div
            style={layerStyle(26)}
            className="depth-layer hidden lg:block absolute right-4 xl:right-6 top-16 z-20 w-60 rotate-6 hover:rotate-0"
          >
            <article
              onClick={onOpenBooking}
              className="bg-white/95 backdrop-blur-md border border-[#C8C5CB]/45 rounded-2xl p-4 shadow-lg cursor-pointer hover:border-[#77767B]/60 transition-colors"
            >
              <div className="flex items-center -space-x-2 mb-2.5">
                <SafeImage
                  src={ASSETS.avatar1}
                  alt="Global founder client"
                  className="w-7 h-7 rounded-full object-cover object-top border-2 border-white"
                  fallbackLabel="F1"
                />
                <SafeImage
                  src={ASSETS.avatar2}
                  alt="SaaS founder client"
                  className="w-7 h-7 rounded-full object-cover object-top border-2 border-white"
                  fallbackLabel="F2"
                />
                <SafeImage
                  src={ASSETS.avatar3}
                  alt="Marketing director client"
                  className="w-7 h-7 rounded-full object-cover object-top border-2 border-white"
                  fallbackLabel="F3"
                />
                <span className="w-7 h-7 rounded-full bg-[#F1EDE9] flex items-center justify-center text-[#1C1B1C] text-xs font-bold border-2 border-white">
                  +
                </span>
              </div>
              <h2 className="text-[16px] font-bold text-[#1C1B1C] leading-snug">
                Any timezone, anytime.
              </h2>
              <p className="mt-1 text-[14px] leading-snug text-[#47464B]">
                Pick a calendar slot instead of phoning India.
              </p>
            </article>
          </div>

          {/* CENTERPIECE: Portrait + 3D Orbital Halo Ring + Orbiting Cards */}
          <div className="relative z-10 flex items-end justify-center w-full max-w-lg mx-auto perspective-stage">
            {/* 3D Orbital Halo Ring */}
            <div
              aria-hidden="true"
              className="orbit-halo pointer-events-none absolute left-1/2 top-1/2 w-[310px] h-[310px] md:w-[440px] md:h-[440px] rounded-full border border-[#C8C5CB]/55"
            >
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#D9F99D] border border-[#77767B]/40" />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#DDD6FE] border border-[#77767B]/40" />
            </div>

            <div style={layerStyle(10)} className="depth-layer relative z-10 w-72 md:w-84 lg:w-[356px]">
              <SafeImage
                src={ASSETS.portrait}
                alt="Dasam Rohith Pavan Kumar portrait"
                className="w-full h-auto aspect-[3/4] object-cover object-top portrait-fade mix-blend-multiply contrast-105 brightness-105 select-none"
                fallbackLabel="Dasam Rohith Pavan Kumar"
              />
            </div>

            {/* 3D Orbiting Card 1: Top-Left (Ads Marketing) */}
            <div
              style={layerStyle(32)}
              className="depth-layer hidden sm:block absolute sm:-left-10 md:-left-28 lg:-left-36 top-12 md:top-16 z-20"
            >
              <button
                type="button"
                onClick={() => onNavigateView('dashboards')}
                className="orbit-card-left text-left w-44 md:w-52 bg-white/92 backdrop-blur-md border border-[#C8C5CB]/45 rounded-xl p-3.5 shadow-xl cursor-pointer hover:border-black/30 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-[#D9F99D] flex items-center justify-center shrink-0">
                    <Megaphone className="w-4 h-4 text-[#1C1B1C]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] md:text-[15px] font-bold text-[#1C1B1C] whitespace-nowrap">
                      Ads Marketing
                    </p>
                    <p className="text-[12px] text-[#47464B] tabular-nums whitespace-nowrap">
                      3.8x Avg ROAS
                    </p>
                  </div>
                </div>
              </button>
            </div>

            {/* 3D Orbiting Card 2: Bottom-Left (BI Dashboard Preview) */}
            <div
              style={layerStyle(24)}
              className="depth-layer hidden md:block absolute md:-left-32 lg:-left-40 bottom-14 z-20"
            >
              <button
                type="button"
                onClick={() => onNavigateView('dashboards')}
                className="orbit-card-left text-left w-48 bg-white/95 backdrop-blur-md border border-[#C8C5CB]/45 rounded-xl p-2 shadow-xl cursor-pointer hover:border-black/30 transition-colors"
              >
                <div className="w-full h-20 overflow-hidden rounded-lg mb-1.5 bg-[#F1EDE9]">
                  <SafeImage
                    src={ASSETS.biDashboard}
                    alt="Business Intelligence dashboard preview"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                    fallbackLabel="BI Suite"
                  />
                </div>
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-[#1C1B1C]">BI Dashboards</span>
                  <BarChart3 className="w-3.5 h-3.5 text-[#47464B]" aria-hidden="true" />
                </div>
              </button>
            </div>

            {/* 3D Orbiting Card 3: Front-Center Overlapping (Automation) */}
            <div
              style={layerStyle(40)}
              className="depth-layer absolute left-1/2 -translate-x-1/2 -bottom-5 z-30"
            >
              <button
                type="button"
                onClick={onOpenBooking}
                className="orbit-card-front text-left w-48 md:w-52 bg-white/94 backdrop-blur-md border border-[#C8C5CB]/55 rounded-xl p-3.5 shadow-xl cursor-pointer hover:border-black/30 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-[#DDD6FE] flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4 text-[#1C1B1C]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] md:text-[15px] font-bold text-[#1C1B1C] whitespace-nowrap">
                      Automation
                    </p>
                    <p className="text-[12px] text-[#47464B] whitespace-nowrap">
                      CRM &amp; AI workflows
                    </p>
                  </div>
                </div>
              </button>
            </div>

            {/* 3D Orbiting Card 4: Right-Top (Consulting) */}
            <div
              style={layerStyle(34)}
              className="depth-layer hidden sm:block absolute sm:-right-10 md:-right-28 lg:-right-36 top-24 z-20"
            >
              <button
                type="button"
                onClick={onOpenBooking}
                className="orbit-card-right text-left w-44 md:w-52 bg-white/92 backdrop-blur-md border border-[#C8C5CB]/45 rounded-xl p-3.5 shadow-xl cursor-pointer hover:border-black/30 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-[#FED7AA] flex items-center justify-center shrink-0">
                    <Network className="w-4 h-4 text-[#1C1B1C]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] md:text-[15px] font-bold text-[#1C1B1C] whitespace-nowrap">
                      Consulting
                    </p>
                    <p className="text-[12px] text-[#47464B] whitespace-nowrap">
                      Founder strategy
                    </p>
                  </div>
                </div>
              </button>
            </div>

            {/* 3D Orbiting Card 5: Bottom-Right (Videos Preview) */}
            <div
              style={layerStyle(26)}
              className="depth-layer hidden md:block absolute md:-right-32 lg:-right-40 bottom-12 z-20"
            >
              <button
                type="button"
                onClick={() => onNavigateView('videos')}
                className="orbit-card-right text-left w-44 bg-white/95 backdrop-blur-md border border-[#C8C5CB]/45 rounded-xl p-2 shadow-xl cursor-pointer hover:border-black/30 transition-colors"
              >
                <div className="w-full h-20 overflow-hidden rounded-lg mb-1.5 bg-[#F1EDE9]">
                  <SafeImage
                    src={ASSETS.videoStudio}
                    alt="Founder video production studio preview"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                    fallbackLabel="Video Reels"
                  />
                </div>
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-[#1C1B1C]">Video Reels</span>
                  <Video className="w-3.5 h-3.5 text-[#47464B]" aria-hidden="true" />
                </div>
              </button>
            </div>
          </div>

          {/* Bottom-Left Social Proof */}
          <div className="hidden md:flex flex-col gap-1.5 absolute left-4 xl:left-6 bottom-6 z-20">
            <span className="w-5 h-px bg-[#C8C5CB]" aria-hidden="true" />
            <p className="text-[14px] leading-snug text-[#47464B] max-w-[180px]">
              Trusted by global founders &amp; teams
            </p>
            <div className="flex items-center -space-x-2 mt-1">
              <SafeImage
                src={ASSETS.avatar1}
                alt="Founder testimonial portrait"
                className="w-7 h-7 rounded-full object-cover object-top border-2 border-[#FDFBF9]"
                fallbackLabel="A"
              />
              <SafeImage
                src={ASSETS.avatar2}
                alt="Founder testimonial portrait"
                className="w-7 h-7 rounded-full object-cover object-top border-2 border-[#FDFBF9]"
                fallbackLabel="B"
              />
              <SafeImage
                src={ASSETS.avatar3}
                alt="Founder testimonial portrait"
                className="w-7 h-7 rounded-full object-cover object-top border-2 border-[#FDFBF9]"
                fallbackLabel="C"
              />
              <span className="w-7 h-7 rounded-full bg-[#F1EDE9] flex items-center justify-center text-xs font-bold text-[#1C1B1C] border-2 border-[#FDFBF9]">
                +
              </span>
            </div>
          </div>

          {/* Bottom-Right Editorial Tag */}
          <div className="hidden md:flex flex-col items-end gap-1.5 absolute right-4 xl:right-6 bottom-6 z-20 text-right">
            <Sparkles className="w-4 h-4 text-[#1C1B1C]" strokeWidth={1.75} aria-hidden="true" />
            <p className="text-[14px] leading-snug text-[#47464B]">
              Less guesswork.
              <br />
              <strong className="text-[#1C1B1C]">More clarity.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
