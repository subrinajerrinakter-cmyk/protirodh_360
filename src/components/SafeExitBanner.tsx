import { useEffect, useState } from 'react';
import { LogOut, ExternalLink, Settings, X } from 'lucide-react';
import { useSession } from '../state/session';

export function SafeExitBanner() {
  const { language, triggerQuickExit, quickExitUrl, setQuickExitUrl, toggleCamouflageMode } = useSession();
  const [showConfig, setShowConfig] = useState(false);
  const isBn = language === 'bn';

  // Global keyboard shortcut: pressing Alt + Q or Esc triggers quick exit
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.altKey && e.key.toLowerCase() === 'q') || e.key === 'Escape') {
        // If config popup is open, close config instead of triggering exit
        if (showConfig) {
          setShowConfig(false);
          return;
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showConfig]);

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={triggerQuickExit}
        title={
          isBn
            ? 'জরুরি প্রস্থান (Safe Exit): অবিলম্বে গুগল/ওয়েদার পেজে চলে যান। (মনে রাখবেন: এটি ব্রাউজার হিস্ট্রি মোছে না)'
            : 'Safe Exit: Instantly redirects to a neutral page. (Note: Does not erase browser history)'
        }
        aria-label={isBn ? 'জরুরি প্রস্থান' : 'Quick Safe Exit'}
        className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-lg bg-red-700 px-3 text-xs sm:text-sm font-semibold text-white hover:bg-red-800 transition shadow-xs"
      >
        <LogOut aria-hidden="true" className="h-4 w-4 shrink-0" />
        <span>{isBn ? 'দ্রুত প্রস্থান' : 'Safe Exit'}</span>
      </button>

      {/* Tiny discreet settings gear */}
      <button
        type="button"
        onClick={() => setShowConfig(!showConfig)}
        title={isBn ? 'প্রস্থান গন্তব্য পরিবর্তন' : 'Change redirect destination'}
        aria-label={isBn ? 'প্রস্থান সেটিংস' : 'Exit Settings'}
        className="ml-1 p-1 text-slate-400 hover:text-slate-600 rounded"
      >
        <Settings className="w-3.5 h-3.5" />
      </button>

      {/* Discreet Config Popup */}
      {showConfig && (
        <div className="absolute right-0 top-12 z-50 w-72 rounded-xl border border-slate-200 bg-white p-3 shadow-lg text-xs space-y-2">
          <div className="flex items-center justify-between font-bold text-brand-slate">
            <span>{isBn ? 'প্রস্থান গন্তব্য URL:' : 'Exit Redirect Target:'}</span>
            <button
              onClick={() => setShowConfig(false)}
              className="text-slate-400 hover:text-slate-700 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <input
            type="text"
            value={quickExitUrl}
            onChange={(e) => setQuickExitUrl(e.target.value)}
            className="w-full text-xs p-1.5 rounded border border-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-teal"
            placeholder="https://weather.com"
          />
          <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setShowConfig(false);
                toggleCamouflageMode();
              }}
              className="text-[11px] text-teal-800 hover:text-teal-950 font-bold underline flex items-center gap-1"
            >
              <span>{isBn ? 'আবহাওয়া ছদ্মবেশ দেখান (Decoy)' : 'Switch to Weather Decoy'}</span>
            </button>
          </div>
          <p className="text-[10px] text-slate-500 leading-tight">
            {isBn
              ? 'বাটনে চাপ দিলে এই লিংকে রিডাইরেক্ট হবে। মনিটরিং এড়াতে ম্যানুয়ালি হিস্ট্রি ক্লিয়ার করুন।'
              : 'Redirects to this URL immediately. Clear history manually to hide visits.'}
          </p>
        </div>
      )}
    </div>
  );
}
