import React from 'react';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  Clapperboard,
  Download,
  MousePointerClick,
  Play,
  Quote,
  Workflow,
} from 'lucide-react';
import { ASSETS, SKILLS, type AppView, type SkillItem } from '../data/portfolioData';
import { HeroSection } from './HeroSection';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';

interface HomeViewProps {
  onOpenBooking: () => void;
  onOpenInstall: () => void;
  onNavigateView: (view: AppView) => void;
}

const getSkillAccentClass = (accent: SkillItem['accent']) => {
  switch (accent) {
    case 'lime':
      return 'bg-[#D9F99D]';
    case 'lavender':
      return 'bg-[#DDD6FE]';
    case 'peach':
      return 'bg-[#FED7AA]';
    default:
      return 'bg-[#F1EDE9]';
  }
};

const renderSkillIcon = (name: SkillItem['iconName']) => {
  switch (name) {
    case 'MousePointerClick':
      return <MousePointerClick className="w-5 h-5 text-[#1C1B1C]" aria-hidden="true" />;
    case 'BarChart3':
      return <BarChart3 className="w-5 h-5 text-[#1C1B1C]" aria-hidden="true" />;
    case 'Workflow':
      return <Workflow className="w-5 h-5 text-[#1C1B1C]" aria-hidden="true" />;
    case 'Clapperboard':
      return <Clapperboard className="w-5 h-5 text-[#1C1B1C]" aria-hidden="true" />;
  }
};

const MARQUEE_PHRASES = [
  'Ads Marketing',
  'Executive BI Dashboards',
  'CRM & AI Automation',
  'Founder Strategy',
  'Video Storytelling',
  'Attribution Clarity',
];

export const HomeView: React.FC<HomeViewProps> = ({
  onOpenBooking,
  onOpenInstall,
  onNavigateView,
}) => {
  return (
    <>
      <HeroSection onOpenBooking={onOpenBooking} onNavigateView={onNavigateView} />

      {/* Subtle Editorial Marquee Ribbon Divider */}
      <div
        aria-hidden="true"
        className="border-y border-[#C8C5CB]/30 bg-[#F7F4F1]/60 py-3 overflow-hidden select-none"
      >
        <div className="marquee-track gap-8 text-xs tracking-wide text-[#47464B]">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
            <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span className="font-bold text-[#1C1B1C]/80">{phrase}</span>
              <span className="text-[#77767B]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* SKILLS & CAPABILITIES SECTION */}
      <section id="skills" className="py-16 md:py-20 bg-[#F7F4F1]/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
            <div>
              <h2
                className="text-[#1C1B1C] font-medium text-balance"
                style={{
                  fontFamily: 'var(--font-headline)',
                  fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
                  lineHeight: '1.1',
                  letterSpacing: '-0.02em',
                }}
              >
                Entrepreneur, Consultant <em className="italic font-normal">&amp; Builder.</em>
              </h2>
              <p className="mt-3 text-[16px] md:text-[17px] leading-[1.55] text-[#47464B] max-w-2xl">
                Full-stack growth execution combining paid acquisition, executive BI reporting,
                no-code automation, and founder-led video storytelling.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenBooking}
              className="self-start md:self-auto inline-flex items-center gap-2 bg-black text-white px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <span>Schedule consultation</span>
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="perspective-stage grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {SKILLS.map((skill) => (
              <TiltCard key={skill.id} className="h-full">
                <article className="h-full bg-white border border-[#C8C5CB]/45 rounded-2xl p-6 shadow-xs flex flex-col justify-between gap-6">
                  <div>
                    <span
                      className={`w-10 h-10 rounded-full ${getSkillAccentClass(
                        skill.accent
                      )} flex items-center justify-center mb-4`}
                    >
                      {renderSkillIcon(skill.iconName)}
                    </span>
                    <h3 className="text-[20px] font-bold text-[#1C1B1C] tracking-tight">
                      {skill.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[#47464B]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#C8C5CB]/30 flex flex-col gap-2">
                    <span className="text-xs text-[#47464B] tracking-wide tabular-nums">
                      {skill.meta}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        skill.targetView === 'book'
                          ? onOpenBooking()
                          : onNavigateView(skill.targetView)
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1C1B1C] hover:underline underline-offset-4 cursor-pointer w-fit"
                    >
                      <span>{skill.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER PHILOSOPHY QUOTE SECTION */}
      <section
        aria-label="Founder philosophy"
        className="py-16 md:py-20 border-t border-[#C8C5CB]/30 bg-[#FDFBF9]"
      >
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <Quote className="w-7 h-7 mx-auto text-[#77767B] mb-5" strokeWidth={1.5} aria-hidden="true" />
          <blockquote
            className="text-[#1C1B1C] italic text-balance font-medium"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)',
              lineHeight: '1.16',
              letterSpacing: '-0.02em',
            }}
          >
            “Data without action is just noise. When ads, business intelligence, and automation
            work as one system, growth becomes predictable.”
          </blockquote>
          <p className="mt-5 text-xs tracking-wide text-[#47464B]">
            Dasam Rohith Pavan Kumar · Founder &amp; Growth Consultant
          </p>
        </div>
      </section>

      {/* DASHBOARDS & VIDEOS SHOWCASE */}
      <section id="dashboards" className="py-16 md:py-20 border-t border-[#C8C5CB]/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="perspective-stage grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left: Created Dashboards Showcase */}
            <TiltCard intensity={5} className="h-full">
              <article className="h-full bg-white border border-[#C8C5CB]/45 rounded-2xl p-6 md:p-7 shadow-xs flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-xs font-bold text-[#47464B] tracking-wide">
                      Created Dashboards · Live BI
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateView('dashboards')}
                      className="text-xs font-bold text-[#1C1B1C] underline underline-offset-4 decoration-[#C8C5CB] hover:decoration-black cursor-pointer whitespace-nowrap"
                    >
                      Open suite
                    </button>
                  </div>

                  <h3
                    className="text-[28px] md:text-[32px] leading-[1.15] text-[#1C1B1C] font-medium"
                    style={{ fontFamily: 'var(--font-headline)', letterSpacing: '-0.015em' }}
                  >
                    Executive Growth &amp; Attribution Suite
                  </h3>
                  <p className="mt-2 text-[14px] md:text-[15px] leading-[1.55] text-[#47464B]">
                    Real-time revenue, multi-channel ad spend, and automated cohort retention built
                    for founders who need instant answers.
                  </p>

                  <button
                    type="button"
                    onClick={() => onNavigateView('dashboards')}
                    aria-label="Open interactive BI dashboards showcase"
                    className="mt-5 w-full block overflow-hidden rounded-xl border border-[#C8C5CB]/35 group cursor-pointer bg-[#F1EDE9]"
                  >
                    <SafeImage
                      src={ASSETS.biDashboard}
                      alt="Executive Business Intelligence dashboard preview"
                      className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackLabel="Executive BI Dashboards"
                    />
                  </button>
                </div>

                <footer className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#C8C5CB]/30">
                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-[16px] font-bold text-[#1C1B1C] tabular-nums">18h/wk</p>
                      <p className="text-xs text-[#47464B]">Reporting saved</p>
                    </div>
                    <div>
                      <p className="text-[16px] font-bold text-[#1C1B1C] tabular-nums">3.8x</p>
                      <p className="text-xs text-[#47464B]">Blended ROAS</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigateView('dashboards')}
                      className="inline-flex items-center gap-1.5 bg-[#F7F4F1] text-[#1C1B1C] border border-[#C8C5CB]/60 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap hover:bg-[#EBE7E2] transition-colors cursor-pointer"
                    >
                      <span>Explore live</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenBooking}
                      className="inline-flex items-center gap-1.5 bg-black text-white px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap hover:scale-[1.02] transition-transform cursor-pointer"
                    >
                      <span>Request demo</span>
                    </button>
                  </div>
                </footer>
              </article>
            </TiltCard>

            {/* Right: Created Videos & Feed Showcase */}
            <TiltCard intensity={5} className="h-full">
              <article
                id="videos"
                className="h-full bg-white border border-[#C8C5CB]/45 rounded-2xl p-6 md:p-7 shadow-xs flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-xs font-bold text-[#47464B] tracking-wide">
                      Videos &amp; Photos · Creator Feed
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateView('videos')}
                      className="text-xs font-bold text-[#1C1B1C] underline underline-offset-4 decoration-[#C8C5CB] hover:decoration-black cursor-pointer whitespace-nowrap"
                    >
                      View gallery
                    </button>
                  </div>

                  <h3
                    className="text-[28px] md:text-[32px] leading-[1.15] text-[#1C1B1C] font-medium"
                    style={{ fontFamily: 'var(--font-headline)', letterSpacing: '-0.015em' }}
                  >
                    Founder Reels &amp; Behind-the-Scenes
                  </h3>
                  <p className="mt-2 text-[14px] md:text-[15px] leading-[1.55] text-[#47464B]">
                    Browse automation breakdowns, dashboard walkthroughs, and ad creative case
                    studies — or install the app to stay updated.
                  </p>

                  <div className="mt-5 relative overflow-hidden rounded-xl border border-[#C8C5CB]/35 group bg-[#F1EDE9]">
                    <SafeImage
                      src={ASSETS.videoStudio}
                      alt="Founder video production desk preview"
                      className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackLabel="Founder Video Reels"
                    />
                    <button
                      type="button"
                      onClick={() => onNavigateView('videos')}
                      aria-label="Browse video reels gallery"
                      className="absolute inset-0 flex items-center justify-center bg-black/22 hover:bg-black/32 transition-colors cursor-pointer"
                    >
                      <span className="w-14 h-14 rounded-full bg-white text-[#1C1B1C] flex items-center justify-center shadow-xl transition-transform duration-200 group-hover:scale-105">
                        <Play className="w-6 h-6 ml-0.5 fill-current" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </div>

                <footer className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#C8C5CB]/30">
                  <p className="text-[14px] text-[#47464B]">New weekly reels &amp; photo updates</p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigateView('videos')}
                      className="inline-flex items-center gap-1.5 bg-[#F7F4F1] text-[#1C1B1C] border border-[#C8C5CB]/60 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap hover:bg-[#EBE7E2] transition-colors cursor-pointer"
                    >
                      <span>Watch reels</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenInstall}
                      className="inline-flex items-center gap-1.5 bg-black text-white px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap hover:scale-[1.02] transition-transform cursor-pointer"
                    >
                      <span>Install the app</span>
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </footer>
              </article>
            </TiltCard>
          </div>
        </div>
      </section>
    </>
  );
};
