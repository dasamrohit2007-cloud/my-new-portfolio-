import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer id="contact" className="border-t border-[#C8C5CB]/40 bg-[#F7F4F1] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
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
              Let’s build your <em className="italic font-normal">next growth system.</em>
            </h2>
            <p className="mt-3 text-[16px] md:text-[17px] leading-[1.55] text-[#47464B] max-w-lg">
              Clients abroad can pick a convenient time slot in their local timezone instead of
              phoning India directly.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3 md:gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm font-bold shadow-md whitespace-nowrap transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <span>Book a call</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <a
                href="https://www.linkedin.com/in/rohith-dasam-1060b6365"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#1C1B1C] border border-[#C8C5CB]/70 px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap transition-colors duration-150 hover:bg-[#EBE7E2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="bg-white border border-[#C8C5CB]/45 rounded-2xl p-6 md:p-7 shadow-xs grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-bold text-[#47464B] tracking-wide">Founder</p>
              <p className="mt-1.5 text-[16px] font-bold text-[#1C1B1C]">
                Dasam Rohith Pavan Kumar
              </p>
              <p className="mt-1 text-[14px] text-[#47464B]">
                Entrepreneur · Consultant · Founder
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-[#47464B] tracking-wide">Direct Email</p>
              <a
                href="mailto:dasamrohit2007@gmail.com"
                className="mt-1.5 block text-[16px] font-bold text-[#1C1B1C] underline decoration-[#C8C5CB] underline-offset-4 hover:decoration-black break-all"
              >
                dasamrohit2007@gmail.com
              </a>
              <p className="mt-1 text-[14px] text-[#47464B]">
                India (IST +05:30) · Global Remote
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#C8C5CB]/30 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#47464B]">
          <p>© {new Date().getFullYear()} Dasam Rohith Pavan Kumar. All rights reserved.</p>
          <p>Ads Marketing · BI Dashboards · Automation Systems</p>
        </div>
      </div>
    </footer>
  );
};
