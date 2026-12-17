import { Sprout, Plus, History, Sparkles, TrendingUp, ArrowRight, ShieldCheck } from 'lucide-react';
import { DecisionRecord, Language } from '../types';
import { SAMPLE_CROPS } from '../data/crops';

interface HomeScreenProps {
  lastDecision?: DecisionRecord;
  onNewDecision: () => void;
  onViewPrevious: () => void;
  onOpenMandiPrices: () => void;
  onLoadDemo: () => void;
  lang: Language;
}

export function HomeScreen({
  lastDecision,
  onNewDecision,
  onViewPrevious,
  onOpenMandiPrices,
  onLoadDemo,
  lang,
}: HomeScreenProps) {
  const isHi = lang === 'hi';

  const lastCrop = lastDecision
    ? SAMPLE_CROPS.find(c => c.id === lastDecision.input.cropId)
    : null;
  const lastRecommended = lastDecision
    ? lastDecision.scenarios.find(s => s.id === lastDecision.recommendedScenarioId)
    : null;

  return (
    <div className="max-w-xl mx-auto px-4 py-8 space-y-6 animate-fade-in" id="home-screen">
      {/* Brand Hero Card */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20 mb-1">
          <Sprout className="w-9 h-9" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
          {isHi ? 'मार्केटलेंस एडवाइज़र' : 'MarketLens Advisor'}
        </h1>
        <p className="text-sm font-semibold text-emerald-800">
          “{isHi ? 'फसल कटाई के बाद सही फैसला लें।' : 'Make the right post-harvest decision.'}”
        </p>
      </div>

      {/* Large Primary Action Button */}
      <div className="space-y-3 pt-2">
        <button
          id="home-new-decision-btn"
          type="button"
          onClick={onNewDecision}
          className="w-full py-5 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.99] text-white font-black text-lg sm:text-xl shadow-lg shadow-emerald-800/20 transition-all cursor-pointer flex items-center justify-center gap-3 group"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Plus className="w-5 h-5 stroke-[3]" />
          </div>
          <span>{isHi ? '+ नई फसल निर्णय गणना' : '+ NEW HARVEST DECISION'}</span>
        </button>

        {/* Secondary: View Previous Decisions */}
        <button
          id="home-view-previous-btn"
          type="button"
          onClick={onViewPrevious}
          className="w-full py-3.5 px-5 rounded-2xl bg-white hover:bg-stone-50 text-stone-800 font-bold text-sm border-2 border-stone-200 shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
        >
          <History className="w-4 h-4 text-stone-500" />
          <span>{isHi ? 'पुराने निर्णय देखें' : 'View Previous Decisions'}</span>
        </button>
      </div>

      {/* Optional Quick Summary of Last Decision */}
      {lastDecision && lastCrop && lastRecommended && (
        <div
          id="home-last-decision-card"
          className="p-4 bg-white border border-stone-200 rounded-3xl shadow-xs space-y-3"
        >
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-500">
            <span>{isHi ? 'हालिया निर्णय संक्षेप' : 'Last Harvest Decision'}</span>
            <span className="text-emerald-700">
              {new Date(lastDecision.createdAt).toLocaleDateString()}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-3xl">{lastCrop.icon}</span>
              <div>
                <div className="font-extrabold text-sm text-stone-900">
                  {lastDecision.input.quantity} {lastDecision.input.unit}{' '}
                  {isHi ? lastCrop.hindiName : lastCrop.name}
                </div>
                <div className="text-xs text-stone-500">
                  🏆 {isHi ? lastRecommended.hindiTitle : lastRecommended.title}
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[11px] text-stone-500 font-semibold">
                {isHi ? 'शुद्ध आय' : 'Net Income'}
              </div>
              <div className="text-lg font-black text-emerald-900">
                ₹{lastRecommended.expectedNetIncome.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Shortcuts */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        {/* Mandi price viewer */}
        <button
          id="home-open-prices-btn"
          type="button"
          onClick={onOpenMandiPrices}
          className="p-3.5 bg-stone-50 hover:bg-stone-100 rounded-2xl border border-stone-200 text-left transition-colors cursor-pointer flex flex-col justify-between"
        >
          <TrendingUp className="w-5 h-5 text-emerald-700 mb-1" />
          <div>
            <div className="font-bold text-xs text-stone-900">
              {isHi ? 'मंडी भाव सूची' : 'Mandi Prices'}
            </div>
            <div className="text-[10px] text-stone-500">
              {isHi ? '14-दिवसीय भाव देखें' : 'View daily rates'}
            </div>
          </div>
        </button>

        {/* Demo Mode Button */}
        <button
          id="home-load-demo-btn"
          type="button"
          onClick={onLoadDemo}
          className="p-3.5 bg-amber-50/70 hover:bg-amber-100/80 rounded-2xl border border-amber-200 text-left transition-colors cursor-pointer flex flex-col justify-between"
        >
          <Sparkles className="w-5 h-5 text-amber-600 mb-1" />
          <div>
            <div className="font-bold text-xs text-amber-950">
              {isHi ? 'डेमो परिदृश्य' : 'Demo Scenario'}
            </div>
            <div className="text-[10px] text-amber-800">
              1000 kg Tomatoes
            </div>
          </div>
        </button>
      </div>

      {/* Simple Disclaimer */}
      <div className="pt-4 text-center">
        <p className="text-[11px] text-stone-400 max-w-sm mx-auto leading-relaxed">
          {isHi
            ? 'मार्केटलेंस अनुमानित मॉडल पर आधारित है। सभी आंकड़े किसानों की सहायता हेतु अनुमान हैं।'
            : 'All financial outputs are estimates based on sample mandi prices and rule-based cost models.'}
        </p>
      </div>
    </div>
  );
}
