import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Smartphone, X } from 'lucide-react';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstallModal: React.FC<InstallModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white text-[#1C1B1C] rounded-2xl border border-[#C8C5CB]/60 p-6 md:p-7 shadow-2xl max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2
              id="install-modal-title"
              className="text-[28px] md:text-[32px] leading-[1.12] font-medium text-[#1C1B1C]"
              style={{ fontFamily: 'var(--font-headline)', letterSpacing: '-0.015em' }}
            >
              Install the app
            </h2>
            <p className="mt-1 text-[14px] text-[#47464B]">
              Follow Dasam Rohith’s latest photos, dashboard walkthroughs, and founder videos.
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

        <div className="flex flex-col gap-4 mb-6">
          <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#F7F4F1] border border-[#C8C5CB]/40">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#D9F99D] flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5 text-[#1C1B1C]" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[15px] font-bold text-[#1C1B1C]">Rohith Dasam Feed App</p>
                <p className="text-xs text-[#47464B]">
                  Photos, video reels &amp; live updates · iOS &amp; Android
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-[13px] text-[#47464B] px-1">
            <p>
              <strong className="text-[#1C1B1C]">iOS Safari:</strong> Tap Share, then select “Add
              to Home Screen”.
            </p>
            <p>
              <strong className="text-[#1C1B1C]">Android Chrome:</strong> Open the menu and tap
              “Install app”.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl border border-[#C8C5CB]/70 bg-white text-sm font-bold text-[#1C1B1C] hover:bg-[#F7F4F1] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Portfolio link copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy app link</span>
              </>
            )}
          </button>
        </div>

        <footer className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-full bg-[#F1EDE9] text-[#1C1B1C] text-sm font-bold hover:bg-[#E5E0DB] transition-colors cursor-pointer"
          >
            Close
          </button>
          <a
            href="https://www.linkedin.com/in/rohith-dasam-1060b6365"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black text-white text-sm font-bold hover:scale-[1.02] transition-transform"
          >
            <span>Get App Link</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </div>
  );
};
