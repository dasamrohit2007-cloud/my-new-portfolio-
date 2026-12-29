import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { TIMEZONES, type TimezoneKey } from '../data/portfolioData';

interface BookingModalProps {
  isOpen: boolean;
  initialTopic?: string;
  onClose: () => void;
}

interface SavedBooking {
  timezone: TimezoneKey;
  slot: string;
  email: string;
  topic: string;
  createdAt: string;
}

const BOOKING_STORAGE_KEY = 'rohith_last_booking_v1';

const TOPIC_OPTIONS = [
  'Growth Advisory',
  'Ads Marketing',
  'BI Dashboards',
  'Automation Systems',
  'Video & Creative',
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialTopic,
  onClose,
}) => {
  const [timezone, setTimezone] = useState<TimezoneKey>('EST');
  const [selectedSlotIdx, setSelectedSlotIdx] = useState(1);
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Growth Advisory');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<SavedBooking | null>(null);

  useEffect(() => {
    if (isOpen) {
      setError('');
      setConfirmed(null);
      if (initialTopic) {
        setTopic(initialTopic);
      }
    }
  }, [isOpen, initialTopic]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tzConfig = TIMEZONES[timezone];
  const activeSlot = tzConfig.slots[selectedSlotIdx] ?? tzConfig.slots[0];

  const handleTimezoneChange = (nextTz: TimezoneKey) => {
    setTimezone(nextTz);
    setSelectedSlotIdx(0);
    setConfirmed(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setError('Please enter a valid work email address.');
      return;
    }

    const record: SavedBooking = {
      timezone,
      slot: activeSlot,
      email: trimmed,
      topic,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }

    setError('');
    setConfirmed(record);
  };

  const topicChoices = TOPIC_OPTIONS.includes(topic)
    ? TOPIC_OPTIONS
    : [topic, ...TOPIC_OPTIONS];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      aria-describedby="booking-modal-desc"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white text-[#1C1B1C] rounded-2xl border border-[#C8C5CB]/60 p-6 md:p-7 shadow-2xl max-w-md w-full max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2
              id="booking-modal-title"
              className="text-[28px] md:text-[32px] leading-[1.12] font-medium text-[#1C1B1C]"
              style={{ fontFamily: 'var(--font-headline)', letterSpacing: '-0.015em' }}
            >
              Book a discovery call
            </h2>
            <p id="booking-modal-desc" className="mt-1 text-[14px] text-[#47464B]">
              Pick a time in your local timezone — automatically synced with India (IST).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 rounded-full bg-[#F7F4F1] text-[#1C1B1C] flex items-center justify-center shrink-0 hover:bg-[#EBE7E2] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="tz-select"
              className="block text-xs font-bold text-[#47464B] mb-1.5"
            >
              Your Timezone
            </label>
            <select
              id="tz-select"
              value={timezone}
              onChange={(e) => handleTimezoneChange(e.target.value as TimezoneKey)}
              className="w-full rounded-xl border border-[#C8C5CB] bg-[#F7F4F1] px-3.5 py-2.5 text-sm text-[#1C1B1C] focus:outline-2 focus:outline-black"
            >
              {(Object.keys(TIMEZONES) as TimezoneKey[]).map((key) => (
                <option key={key} value={key}>
                  {TIMEZONES[key].label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-bold text-[#47464B] mb-1.5">
              Available 30-Min Slots
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {tzConfig.slots.map((slot, idx) => {
                const selected = idx === selectedSlotIdx;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setSelectedSlotIdx(idx);
                      setConfirmed(null);
                    }}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-bold tabular-nums text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-black bg-black text-white'
                        : 'border-[#C8C5CB]/80 bg-[#F7F4F1] text-[#1C1B1C] hover:bg-[#EBE7E2]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="topic-select"
              className="block text-xs font-bold text-[#47464B] mb-1.5"
            >
              Focus Area
            </label>
            <select
              id="topic-select"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-xl border border-[#C8C5CB] bg-[#F7F4F1] px-3.5 py-2.5 text-sm text-[#1C1B1C] focus:outline-2 focus:outline-black"
            >
              {topicChoices.map((choice) => (
                <option key={choice} value={choice}>
                  {choice}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="client-email"
              className="block text-xs font-bold text-[#47464B] mb-1.5"
            >
              Your Email
            </label>
            <input
              id="client-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="you@company.com"
              className="w-full rounded-xl border border-[#C8C5CB] bg-[#F7F4F1] px-3.5 py-2.5 text-sm text-[#1C1B1C] placeholder:text-[#77767B] focus:outline-2 focus:outline-black"
            />
          </div>

          <div>
            <label
              htmlFor="client-notes"
              className="block text-xs font-bold text-[#47464B] mb-1.5"
            >
              Brief Context (optional)
            </label>
            <textarea
              id="client-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Current ad channels, BI stack, or automation goals..."
              className="w-full rounded-xl border border-[#C8C5CB] bg-[#F7F4F1] px-3.5 py-2 text-sm text-[#1C1B1C] placeholder:text-[#77767B] focus:outline-2 focus:outline-black resize-none"
            />
          </div>

          {error && (
            <p className="text-xs font-bold text-[#BA1A1A] bg-[#BA1A1A]/8 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}

          {confirmed && (
            <div className="flex items-start gap-2.5 bg-[#D9F99D]/55 border border-[#C8C5CB]/40 p-3.5 rounded-xl text-[13px] text-[#1C1B1C]">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-snug">
                Request saved for <strong className="tabular-nums">{confirmed.slot}</strong> (
                {confirmed.topic}). Calendar invite details will be sent from{' '}
                <strong>dasamrohit2007@gmail.com</strong> to {confirmed.email}.
              </p>
            </div>
          )}

          <footer className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full bg-[#F1EDE9] text-[#1C1B1C] text-sm font-bold hover:bg-[#E5E0DB] transition-colors cursor-pointer"
            >
              {confirmed ? 'Done' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-black text-white text-sm font-bold hover:scale-[1.02] transition-transform cursor-pointer"
            >
              Confirm call
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
};
