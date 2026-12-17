import { useState } from 'react';
import { X, TrendingUp, TrendingDown, Clock, MapPin, Phone, Info } from 'lucide-react';
import { SAMPLE_MARKETS } from '../data/markets';
import { SAMPLE_CROPS } from '../data/crops';
import { Language } from '../types';

interface MarketPriceModalProps {
  initialCropId: string;
  lang: Language;
  onClose: () => void;
}

export function MarketPriceModal({
  initialCropId,
  lang,
  onClose,
}: MarketPriceModalProps) {
  const isHi = lang === 'hi';
  const [activeCropId, setActiveCropId] = useState(initialCropId || 'tomato');

  const activeCrop = SAMPLE_CROPS.find(c => c.id === activeCropId) || SAMPLE_CROPS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4">
      <div
        id="market-price-modal"
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-stone-100 flex items-center justify-between bg-stone-50">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-lg text-stone-900">
                {isHi ? 'मंडी भाव सूचना' : 'Market Price Information'}
              </h3>
              <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full uppercase">
                {isHi ? 'डेमो डेटा' : 'Demo Feed'}
              </span>
            </div>
            <p className="text-xs text-stone-500">
              {isHi ? 'आसपास की मंडियों के 14-दिवसीय ऐतिहासिक एवं ताज़ा भाव' : '14-day sample price trends & operating hours across nearby mandis'}
            </p>
          </div>
          <button
            id="close-price-modal-btn"
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Crop Selector Tabs */}
        <div className="px-4 py-2.5 border-b border-stone-100 bg-white flex items-center gap-2 overflow-x-auto no-scrollbar">
          {SAMPLE_CROPS.map(crop => (
            <button
              id={`mandi-crop-tab-${crop.id}`}
              key={crop.id}
              type="button"
              onClick={() => setActiveCropId(crop.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeCropId === crop.id
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <span>{crop.icon}</span>
              <span>{isHi ? crop.hindiName : crop.name}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              {isHi
                ? 'यह प्रोटोटाइप नमूना डेटा है। उत्पादन में यह राष्ट्रीय कृषि बाजार (e-NAM) अथवा अगमार्कनेट लाइव एपीआई से जुड़ेगा।'
                : 'Sample / demonstration mandi feed. In production, this service connects live to e-NAM / Agmarknet government agricultural price APIs.'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {SAMPLE_MARKETS.map(m => {
              const history = m.prices[activeCropId] || m.prices['other'] || [];
              const latest = history[history.length - 1];
              const prev = history[history.length - 2];
              const isUp = latest && prev && latest.avgPrice >= prev.avgPrice;

              return (
                <div
                  id={`mandi-price-card-${m.id}`}
                  key={m.id}
                  className="p-4 rounded-2xl border border-stone-200 bg-stone-50/50 hover:bg-stone-50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-sm text-stone-900">
                        {isHi ? m.hindiName.split(' ')[0] : m.name.split(' ')[0]}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-md">
                        {m.distanceKm} km
                      </span>
                    </div>

                    <div className="mt-3">
                      <div className="text-[11px] text-stone-500 uppercase font-bold">
                        {isHi ? 'औसत भाव (Modal Rate)' : 'Modal Rate'}
                      </div>
                      <div className="text-2xl font-black text-stone-900 mt-0.5">
                        ₹{latest ? latest.avgPrice : activeCrop.basePricePerKg}
                        <span className="text-xs font-semibold text-stone-500">/kg</span>
                      </div>
                      <div className="text-xs text-stone-500 mt-1 flex items-center justify-between">
                        <span>Min: ₹{latest ? latest.minPrice : 20}</span>
                        <span>Max: ₹{latest ? latest.maxPrice : 30}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-200/80 text-[11px] space-y-1.5 text-stone-600">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-stone-400" />
                      <span>{isHi ? m.hindiOperatingHours : m.operatingHours}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-stone-400" />
                      <span>{m.contactNumber}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 7-Day Trend Visual Sparkline */}
          <div className="p-4 bg-white border border-stone-200 rounded-2xl">
            <h4 className="font-bold text-xs uppercase tracking-wide text-stone-600 mb-3">
              {isHi ? '7-दिवसीय भाव प्रवृत्ति (Trend)' : 'Recent 7-Day Trend Comparison (₹/kg)'}
            </h4>
            <div className="space-y-3">
              {SAMPLE_MARKETS.map(m => {
                const history = (m.prices[activeCropId] || m.prices['other'] || []).slice(-7);
                const maxVal = Math.max(...history.map(h => h.avgPrice), 30);
                const minVal = Math.min(...history.map(h => h.avgPrice), 15);

                return (
                  <div key={m.id} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-stone-800">
                        {isHi ? m.hindiName.split(' ')[0] : m.name.split(' ')[0]} ({m.distanceKm} km)
                      </span>
                      <span className="font-mono text-stone-600">
                        ₹{history[history.length - 1]?.avgPrice}/kg
                      </span>
                    </div>
                    {/* Visual mini bar sparkline */}
                    <div className="grid grid-cols-7 gap-1 h-8 items-end">
                      {history.map((pt, idx) => {
                        const heightPct = Math.max(20, Math.round(((pt.avgPrice - minVal + 5) / (maxVal - minVal + 5)) * 100));
                        return (
                          <div
                            key={idx}
                            className="bg-emerald-600/75 hover:bg-emerald-600 rounded-xs transition-all relative group"
                            style={{ height: `${heightPct}%` }}
                            title={`${pt.date}: ₹${pt.avgPrice}/kg`}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
