import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { AppView } from '../data/portfolioData';

interface HeaderProps {
  activeView: AppView;
  activeSection: 'about' | 'skills' | 'contact';
  onNavigateView: (view: AppView, sectionId?: string) => void;
  onOpenInstall: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  activeSection,
  onNavigateView,
  onOpenInstall,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    id: string;
    label: string;
    isActive: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'about',
      label: 'About',
      isActive: activeView === 'home' && activeSection === 'about',
      onClick: () => onNavigateView('home', 'about'),
    },
    {
      id: 'skills',
      label: 'Skills',
      isActive: activeView === 'home' && activeSection === 'skills',
      onClick: () => onNavigateView('home', 'skills'),
    },
    {
      id: 'dashboards',
      label: 'Dashboards',
      isActive: activeView === 'dashboards',
      onClick: () => onNavigateView('dashboards'),
    },
    {
      id: 'videos',
      label: 'Videos',
      isActive: activeView === 'videos',
      onClick: () => onNavigateView('videos'),
    },
    {
      id: 'contact',
      label: 'Contact',
      isActive: activeView === 'home' && activeSection === 'contact',
      onClick: () => onNavigateView('home', 'contact'),
    },
  ];

  const handleNavClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF9]/92 backdrop-blur-md border-b border-[#C8C5CB]/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick(() => onNavigateView('home', 'about'))}
          className="text-[20px] font-bold tracking-tight text-[#1C1B1C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black rounded-sm"
        >
          Rohith Dasam®
        </button>

        {/* Zone 2: 5 Single-Line Navigation Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              aria-current={item.isActive ? 'page' : undefined}
              className={`relative py-1 text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black rounded-sm ${
                item.isActive
                  ? 'text-[#1C1B1C]'
                  : 'text-[#47464B] hover:text-[#1C1B1C]'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#1C1B1C] transition-transform duration-200 origin-left ${
                  item.isActive ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ Mobile Menu Toggle) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenInstall}
            className="hidden sm:inline-flex items-center justify-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <span>Install the app</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C8C5CB]/60 bg-white text-[#1C1B1C] hover:bg-[#F7F4F1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#C8C5CB]/30 bg-[#FDFBF9] px-4 py-4">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.onClick)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                  item.isActive
                    ? 'bg-[#F1EDE9] text-[#1C1B1C]'
                    : 'text-[#47464B] hover:bg-[#F7F4F1] hover:text-[#1C1B1C]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInstall();
              }}
              className="mt-2 sm:hidden inline-flex items-center justify-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap"
            >
              <span>Install the app</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
