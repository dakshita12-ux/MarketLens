import { ArrowUpRight, ArrowDownRight, MapPin, Calendar, Truck, Warehouse, ChevronRight } from 'lucide-react';
import { Scenario, Language } from '../types';
import { RiskMeter } from './RiskMeter';
import { ConfidenceMeter } from './ConfidenceMeter';

interface ScenarioCardProps {
  key?: string;
  scenario: Scenario;
  isRecommended: boolean;
  onSelect: () => void;
  lang: Language;
}

export function ScenarioCard({
  scenario,
  isRecommended,
  onSelect,
  lang,
}: ScenarioCardProps) {
  const isHi = lang === 'hi';
  const delta = scenario.netProfitDeltaAgainstSellNow;

  return (
    <div
      id={`scenario-card-${scenario.id}`}
      onClick={onSelect}
      className={`relative rounded-2xl border-2 transition-all cursor-pointer p-4 sm:p-5 flex flex-col justify-between ${
        isRecommended
          ? 'bg-gradient-to-b from-emerald-50/90 to-white border-emerald-600 shadow-md ring-2 ring-emerald-500/30'
          : 'bg-white border-stone-200 hover:border-stone-300 shadow-xs'
      }`}
    >
      {/* Recommended Tag or Highest Income Tag */}
      {isRecommended ? (
        <div className="absolute -top-3 left-4 bg-emerald-700 text-white font-black text-[10px] sm:text-[11px] uppercase tracking-wider px-3 py-0.5 rounded-full shadow-xs flex items-center gap-1">
          <span>🛡️</span>
          <span>{isHi ? (scenario.hindiRecommendationBadge || 'सर्वोत्तम जोखिम-समायोजित') : (scenario.recommendationBadge || 'BEST RISK-ADJUSTED OPTION')}</span>
        </div>
      ) : scenario.isHighestIncome ? (
        <div className="absolute -top-3 left-4 bg-amber-600 text-white font-black text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1">
          <span>⚡</span>
          <span>{isHi ? 'उच्चतम संभावित आय (अधिक जोखिम)' : 'HIGHEST EXPECTED INCOME (Higher Risk)'}</span>
        </div>
      ) : null}

      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between gap-2 mt-1 mb-2">
          <span className="text-xs font-black uppercase px-2.5 py-0.5 rounded-md bg-stone-100 text-stone-700">
            {isHi ? scenario.hindiBadge : scenario.badge}
          </span>
          <RiskMeter level={scenario.riskLevel} lang={lang} compact />
        </div>

        <h3 className="text-lg font-extrabold text-stone-900 leading-snug">
          {isHi ? scenario.hindiTitle : scenario.title}
        </h3>

        <p className="text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed">
          {isHi ? scenario.hindiDescription : scenario.description}
        </p>

        {/* Quick parameters */}
        <div className="flex items-center gap-3 mt-3 pt-2.5 border-t border-stone-100 text-xs text-stone-600 flex-wrap">
          <span className="inline-flex items-center gap-1 font-medium">
            <MapPin className="w-3.5 h-3.5 text-stone-400" />
            {scenario.marketName.split(' ')[0]} ({scenario.distanceKm} km)
          </span>
          <span className="inline-flex items-center gap-1 font-medium">
            <Calendar className="w-3.5 h-3.5 text-stone-400" />
            {scenario.storageDays === 0
              ? isHi ? 'आज ही' : 'Today'
              : `${scenario.storageDays} ${isHi ? 'दिन' : 'days'}`}
          </span>
          <span className="inline-flex items-center gap-1 font-medium">
            <Truck className="w-3.5 h-3.5 text-stone-400" />
            {scenario.transportOption}
          </span>
        </div>
      </div>

      {/* Financial Highlight */}
      <div className="mt-4 pt-3 border-t border-stone-100">
        <div className="text-xs font-bold text-stone-500 uppercase tracking-wide">
          {isHi ? 'अनुमानित शुद्ध आय' : 'Expected Net Income'}
        </div>
        <div className="flex items-baseline justify-between gap-2 mt-0.5">
          <div className="text-2xl sm:text-3xl font-black text-emerald-950 tracking-tight">
            ₹{scenario.expectedNetIncome.toLocaleString('en-IN')}
          </div>

          {/* Profit delta pill */}
          {delta !== 0 && (
            <div
              className={`inline-flex items-center gap-0.5 text-xs font-extrabold px-2 py-0.5 rounded-full ${
                delta > 0
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-rose-100 text-rose-800'
              }`}
            >
              {delta > 0 ? (
                <ArrowUpRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5" />
              )}
              <span>
                {delta > 0 ? '+' : ''}₹{Math.abs(delta).toLocaleString('en-IN')}
              </span>
            </div>
          )}
        </div>

        {/* Confidence Progress & Details Link */}
        <div className="flex items-center justify-between gap-2 mt-3 pt-2 border-t border-stone-100 text-xs">
          <ConfidenceMeter
            level={scenario.confidenceLevel}
            score={scenario.confidenceScore}
            lang={lang}
            compact
          />

          <span className="font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-0.5">
            {isHi ? 'विस्तार देखें' : 'View Details'}
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
