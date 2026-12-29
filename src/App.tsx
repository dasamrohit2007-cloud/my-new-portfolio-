import { useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { DashboardsView } from './components/DashboardsView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { InstallModal } from './components/InstallModal';
import { VideosView } from './components/VideosView';
import type { AppView } from './data/portfolioData';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [activeSection, setActiveSection] = useState<'about' | 'skills' | 'contact'>('about');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState<string | undefined>(undefined);
  const [installOpen, setInstallOpen] = useState(false);

  const handleOpenBooking = (topic?: string) => {
    setBookingTopic(topic);
    setBookingOpen(true);
  };

  const handleNavigateView = (view: AppView, sectionId?: string) => {
    setActiveView(view);

    if (view === 'home') {
      const target = (sectionId as 'about' | 'skills' | 'contact') || 'about';
      setActiveSection(target);
      window.requestAnimationFrame(() => {
        if (target === 'about') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(target);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF9] text-[#1C1B1C]">
      <Header
        activeView={activeView}
        activeSection={activeSection}
        onNavigateView={handleNavigateView}
        onOpenInstall={() => setInstallOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView
            onOpenBooking={() => handleOpenBooking()}
            onOpenInstall={() => setInstallOpen(true)}
            onNavigateView={(view) => handleNavigateView(view)}
          />
        )}

        {activeView === 'dashboards' && (
          <DashboardsView
            onBackHome={() => handleNavigateView('home', 'about')}
            onOpenBooking={(topic) => handleOpenBooking(topic)}
          />
        )}

        {activeView === 'videos' && (
          <VideosView
            onBackHome={() => handleNavigateView('home', 'about')}
            onOpenInstall={() => setInstallOpen(true)}
          />
        )}
      </main>

      <Footer onOpenBooking={() => handleOpenBooking()} />

      <BookingModal
        isOpen={bookingOpen}
        initialTopic={bookingTopic}
        onClose={() => setBookingOpen(false)}
      />

      <InstallModal isOpen={installOpen} onClose={() => setInstallOpen(false)} />
    </div>
  );
}
