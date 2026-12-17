import { Check, Clock, TrendingUp, TrendingDown, Minus, MapPin } from 'lucide-react';
import { SAMPLE_MARKETS } from '../data/markets';
import { Language } from '../types';

interface MarketSelectorProps {
  selectedMarketIds: string[];
  onToggleMarket: (marketId: string) => void;
  cropId: string;
  lang: Language;
}

export function MarketSelector({
  selectedMarketIds,
  onToggleMarket,
  cropId,
  lang,
}: MarketSelectorProps) {
  const isHi = lang === 'hi';

  return (
    <div className="space-y-3" id="market-selector-container">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-stone-600 uppercase tracking-wide">
          {isHi ? 'आसपास की मंडियां (नमूना डेटा):' : 'Nearby Mandis (Sample Data):'}
        </label>
        <span className="text-[11px] font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
          {selectedMarketIds.length} {isHi ? 'चुनी गई' : 'selected'}
        </span>
      </div>

      <div className="space-y-2.5">
        {SAMPLE_MARKETS.map(market => {
          const isSelected = selectedMarketIds.includes(market.id);
          const history = market.prices[cropId] || market.prices['other'] || [];
          const latest = history[history.length - 1];
          const avgPrice = latest ? latest.avgPrice : 25;
          const minPrice = latest ? latest.minPrice : 22;
          const maxPrice = latest ? latest.maxPrice : 28;

          return (
            <div
              id={`market-card-${market.id}`}
              key={market.id}
              onClick={() => onToggleMarket(market.id)}
              className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/70 shadow-xs ring-2 ring-emerald-400/40'
                  : 'border-stone-200 bg-white hover:border-stone-300 opacity-80'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                {/* Left info */}
                <div className="flex items-start gap-2.5">
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                      isSelected
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-stone-100 border-stone-300 text-transparent'
                    }`}
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-stone-900 text-sm">
                        {isHi ? market.hindiName : market.name}
                      </span>
                      {market.isLocal && (
                        <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.2 bg-amber-100 text-amber-800 rounded-md">
                          {isHi ? 'निकटतम' : 'Local'}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-stone-500 mt-1">
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                        <MapPin className="w-3.5 h-3.5" />
                        {market.distanceKm} km
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-stone-400" />
                        {isHi ? market.hindiOperatingHours : market.operatingHours}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Price Highlight */}
                <div className="text-right shrink-0">
                  <div className="text-xs text-stone-500 font-medium">
                    {isHi ? 'औसत भाव' : 'Avg Rate'}
                  </div>
                  <div className="text-lg font-black text-stone-900 leading-tight">
                    ₹{avgPrice}
                    <span className="text-xs font-semibold text-stone-500">/kg</span>
                  </div>
                  <div className="text-[10px] text-stone-500">
                    ₹{minPrice} - ₹{maxPrice}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
