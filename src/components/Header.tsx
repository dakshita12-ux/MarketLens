import { Languages, Wifi, Sparkles, UserCheck, Sprout, ArrowLeft, History, TrendingUp } from 'lucide-react';
import { Language, UserRole } from '../types';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  userRole: UserRole;
  onToggleUserRole: () => void;
  onLoadDemo: () => void;
  onGoHome: () => void;
  onOpenPrices?: () => void;
  onOpenHistory?: () => void;
  canGoBack?: boolean;
  onGoBack?: () => void;
  savedDecisionsCount?: number;
}

export function Header({
  lang,
  onToggleLang,
  userRole,
  onToggleUserRole,
  onLoadDemo,
  onGoHome,
  onOpenPrices,
  onOpenHistory,
  canGoBack,
  onGoBack,
  savedDecisionsCount = 0,
}: HeaderProps) {
  const isHi = lang === 'hi';

  return (
    <header
      id="app-header"
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs"
    >
      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-2">
        {/* Left: Back or Brand */}
        <div className="flex items-center gap-2">
          {canGoBack && onGoBack && (
            <button
              id="header-back-btn"
              type="button"
              onClick={onGoBack}
              className="p-2 rounded-xl text-stone-600 hover:text-stone-950 hover:bg-stone-100 border border-stone-200 transition-colors cursor-pointer"
              title={isHi ? 'पीछे जाएं' : 'Go back'}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}

          <button
            id="brand-home-btn"
            type="button"
            onClick={onGoHome}
            className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer focus:outline-none"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs group-hover:bg-emerald-700 transition-colors">
              <Sprout className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-stone-900 text-base sm:text-lg leading-tight tracking-tight">
                  {isHi ? 'मार्केटलेंस' : 'MarketLens'}
                </span>
                <span className="text-emerald-700 font-bold text-xs tracking-wide uppercase px-1.5 py-0.5 bg-emerald-50 rounded-md border border-emerald-200/60 hidden xs:inline">
                  {isHi ? 'सलाहकार' : 'Advisor'}
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-stone-500 font-medium hidden md:block">
                {isHi ? 'फसल कटाई के बाद सही फैसला लें' : 'Make the right post-harvest decision'}
              </p>
            </div>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Quick Mandi Prices */}
          {onOpenPrices && (
            <button
              id="header-prices-btn"
              type="button"
              onClick={onOpenPrices}
              className="p-2 sm:px-2.5 sm:py-1.5 rounded-xl text-xs font-semibold text-stone-700 hover:bg-stone-100 border border-stone-200 transition-colors cursor-pointer flex items-center gap-1.5"
              title={isHi ? 'मंडी भाव देखें' : 'Mandi Prices'}
            >
              <TrendingUp className="w-4 h-4 text-emerald-700" />
              <span className="hidden lg:inline">{isHi ? 'मंडी भाव' : 'Prices'}</span>
            </button>
          )}

          {/* Previous History */}
          {onOpenHistory && (
            <button
              id="header-history-btn"
              type="button"
              onClick={onOpenHistory}
              className="relative p-2 sm:px-2.5 sm:py-1.5 rounded-xl text-xs font-semibold text-stone-700 hover:bg-stone-100 border border-stone-200 transition-colors cursor-pointer flex items-center gap-1.5"
              title={isHi ? 'पुराने निर्णय' : 'Saved Decisions'}
            >
              <History className="w-4 h-4 text-stone-600" />
              <span className="hidden lg:inline">{isHi ? 'इतिहास' : 'History'}</span>
              {savedDecisionsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {savedDecisionsCount}
                </span>
              )}
            </button>
          )}

          {/* Fast Demo Mode */}
          <button
            id="header-load-demo-btn"
            type="button"
            onClick={onLoadDemo}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100 transition-colors cursor-pointer"
            title="Load 1000kg Tomatoes demo scenario"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>{isHi ? 'डेमो' : 'Demo'}</span>
          </button>

          {/* User Role Badge / Switch */}
          <button
            id="user-role-toggle-btn"
            type="button"
            onClick={onToggleUserRole}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-stone-100 text-stone-700 hover:bg-stone-200 border border-stone-200 transition-colors cursor-pointer"
            title="Toggle Farmer / Extension Worker view"
          >
            <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span className="hidden sm:inline">
              {userRole === 'extension_worker'
                ? isHi ? 'विस्तार कार्यकर्ता' : 'Ext. Worker'
                : isHi ? 'किसान' : 'Farmer'}
            </span>
          </button>

          {/* Offline indicator */}
          <div
            className="hidden xl:flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-emerald-800 bg-emerald-50 border border-emerald-200"
            title="All rules calculate locally"
          >
            <Wifi className="w-3 h-3 text-emerald-600" />
            <span>{isHi ? 'ऑफ़लाइन' : 'Offline'}</span>
          </div>

          {/* Language Switcher */}
          <button
            id="language-toggle-btn"
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 transition-colors shadow-xs cursor-pointer"
            aria-label="Toggle language between English and Hindi"
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{isHi ? 'English' : 'हिंदी'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
