import { useState, useMemo } from 'react';
import { Sliders, RefreshCw, Zap, TrendingUp, Calendar, MapPin, Truck } from 'lucide-react';
import { HarvestInput, StorageType, TransportType, Language, Scenario } from '../types';
import { SAMPLE_MARKETS } from '../data/markets';
import { calculateScenario } from '../services/simulationService';
import { RiskMeter } from './RiskMeter';
import { ConfidenceMeter } from './ConfidenceMeter';

interface WhatIfSimulatorProps {
  initialInput: HarvestInput;
  lang: Language;
  onApplyScenarioAsDecision?: (scenario: Scenario) => void;
}

export function WhatIfSimulator({
  initialInput,
  lang,
  onApplyScenarioAsDecision,
}: WhatIfSimulatorProps) {
  const isHi = lang === 'hi';

  const [simDays, setSimDays] = useState<number>(initialInput.storageDays || 0);
  const [simMarketId, setSimMarketId] = useState<string>(
    initialInput.selectedMarketIds[0] || SAMPLE_MARKETS[0].id
  );
  const [simStorageOption, setSimStorageOption] = useState<StorageType>(
    initialInput.storageOption || 'room'
  );
  const [simTransport, setSimTransport] = useState<TransportType>(
    initialInput.transportOption || 'tempo'
  );

  // Calculate dynamic scenario instantly
  const simulatedScenario = useMemo(() => {
    return calculateScenario({
      id: 'simulated_custom',
      scenarioType: 'custom',
      title: 'Custom What-If Simulation',
      hindiTitle: 'कस्टम क्या-अगर सिमुलेशन',
      badge: '🎛️ CUSTOM WHAT-IF',
      hindiBadge: '🎛️ कस्टम सिमुलेशन',
      description: `Testing ${simDays} days storage dispatched to ${SAMPLE_MARKETS.find(m => m.id === simMarketId)?.name || 'Market'}.`,
      hindiDescription: `${simDays} दिन रोकने और लक्षित मंडी भेजने का अनुमान।`,
      marketId: simMarketId,
      storageDays: simDays,
      storageOption: simDays === 0 ? 'none' : simStorageOption,
      transportOption: simTransport,
      input: initialInput,
    });
  }, [simDays, simMarketId, simStorageOption, simTransport, initialInput]);

  // Presets
  const applyPresetSellNow = () => {
    setSimDays(0);
    const local = SAMPLE_MARKETS.find(m => m.isLocal) || SAMPLE_MARKETS[0];
    setSimMarketId(local.id);
  };

  const applyPresetStore3 = () => {
    setSimDays(3);
    const local = SAMPLE_MARKETS.find(m => m.isLocal) || SAMPLE_MARKETS[0];
    setSimMarketId(local.id);
    if (simStorageOption === 'none') setSimStorageOption('room');
  };

  const applyPresetBestMarket = () => {
    setSimDays(0);
    // Best market by current rate
    setSimMarketId('market_c');
    setSimTransport('truck');
  };

  return (
    <div
      id="what-if-simulator-container"
      className="bg-white border-2 border-emerald-500/80 rounded-3xl p-5 sm:p-6 shadow-md space-y-6"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-100 text-emerald-900 mb-1">
            <Sliders className="w-3.5 h-3.5 text-emerald-700" />
            <span>{isHi ? 'इंटरैक्टिव क्या-अगर सिम्युलेटर' : 'WHAT-IF SCENARIO SIMULATOR'}</span>
          </div>
          <h3 className="text-xl font-black text-stone-900 leading-snug">
            {isHi ? 'मान बदलकर देखें क्या नतीजा निकलेगा' : 'Change parameters and see live results'}
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            {isHi ? 'दिन, मंडी या वाहन बदलें — अनुमानित शुद्ध आय तुरंत अपडेट होगी' : 'Adjust storage days, mandi destination, or vehicle to observe profit vs risk tradeoff'}
          </p>
        </div>

        {/* Preset Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            id="sim-preset-sell-now"
            type="button"
            onClick={applyPresetSellNow}
            className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 transition-colors cursor-pointer"
          >
            🏪 {isHi ? 'अभी बेचें' : 'Sell Now'}
          </button>
          <button
            id="sim-preset-store-3"
            type="button"
            onClick={applyPresetStore3}
            className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 transition-colors cursor-pointer"
          >
            🧊 {isHi ? '3 दिन रोकें' : 'Store 3 Days'}
          </button>
          <button
            id="sim-preset-best-mandi"
            type="button"
            onClick={applyPresetBestMarket}
            className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 transition-colors cursor-pointer"
          >
            🚚 {isHi ? 'बड़ी मंडी भेजें' : 'Best Market'}
          </button>
        </div>
      </div>

      {/* Interactive Controls Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-200">
        {/* 1. Storage Days Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="sim-storage-days-slider" className="text-xs font-bold text-stone-700 uppercase tracking-wide flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-stone-500" />
              <span>{isHi ? 'भंडारण दिन' : 'Storage Days'}:</span>
            </label>
            <span className="text-xs font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md font-mono">
              {simDays} {isHi ? 'दिन' : 'days'}
            </span>
          </div>
          <input
            id="sim-storage-days-slider"
            type="range"
            min="0"
            max="14"
            step="1"
            value={simDays}
            onChange={e => setSimDays(parseInt(e.target.value, 10))}
            className="w-full h-2.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
          />
          <div className="flex justify-between text-[10px] text-stone-400 font-medium">
            <span>0</span>
            <span>3</span>
            <span>7</span>
            <span>14</span>
          </div>

          {/* Storage method if days > 0 */}
          {simDays > 0 && (
            <div className="pt-1">
              <select
                id="sim-storage-type-select"
                value={simStorageOption}
                onChange={e => setSimStorageOption(e.target.value as StorageType)}
                aria-label={isHi ? 'भंडारण प्रकार' : 'Storage Facility Type'}
                className="w-full text-xs font-semibold p-1.5 bg-white border border-stone-300 rounded-lg text-stone-800 focus:outline-none"
              >
                <option value="room">{isHi ? 'कमरा / बरामदा' : 'Home Room / Veranda'}</option>
                <option value="warehouse">{isHi ? 'मंडी गोदाम' : 'Mandi Warehouse'}</option>
                <option value="cold_storage">{isHi ? 'कोल्ड स्टोरेज' : 'Cold Storage'}</option>
                <option value="none">{isHi ? 'खुले में' : 'Open / No Storage'}</option>
              </select>
            </div>
          )}
        </div>

        {/* 2. Destination Market */}
        <div className="space-y-2">
          <label htmlFor="sim-market-select" className="text-xs font-bold text-stone-700 uppercase tracking-wide flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-stone-500" />
            <span>{isHi ? 'गंतव्य मंडी' : 'Destination Mandi'}:</span>
          </label>
          <select
            id="sim-market-select"
            value={simMarketId}
            onChange={e => setSimMarketId(e.target.value)}
            className="w-full text-xs font-semibold p-2.5 bg-white border border-stone-300 rounded-xl text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {SAMPLE_MARKETS.map(m => (
              <option key={m.id} value={m.id}>
                {isHi ? m.hindiName : m.name} ({m.distanceKm} km)
              </option>
            ))}
          </select>
          <div className="text-[11px] text-stone-500">
            {isHi ? 'दूरी' : 'Distance'}: {SAMPLE_MARKETS.find(m => m.id === simMarketId)?.distanceKm} km
          </div>
        </div>

        {/* 3. Transport Vehicle */}
        <div className="space-y-2">
          <label htmlFor="sim-transport-select" className="text-xs font-bold text-stone-700 uppercase tracking-wide flex items-center gap-1">
            <Truck className="w-3.5 h-3.5 text-stone-500" />
            <span>{isHi ? 'परिवहन वाहन' : 'Transport Mode'}:</span>
          </label>
          <select
            id="sim-transport-select"
            value={simTransport}
            onChange={e => setSimTransport(e.target.value as TransportType)}
            className="w-full text-xs font-semibold p-2.5 bg-white border border-stone-300 rounded-xl text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="tractor">{isHi ? '🚜 ट्रैक्टर ट्रॉली' : '🚜 Tractor Trolley'}</option>
            <option value="tempo">{isHi ? '🚚 छोटा हाथी / टेम्पो' : '🚚 Tempo / Mini Truck'}</option>
            <option value="truck">{isHi ? '🚛 बड़ा ट्रक' : '🚛 Commercial Truck'}</option>
            <option value="no_vehicle">{isHi ? '🤝 भाड़े पर साझा गाड़ी' : '🤝 Hired Freight'}</option>
          </select>
        </div>
      </div>

      {/* Dynamic Results Banner */}
      <div className="p-4 bg-emerald-50/70 border border-emerald-300 rounded-2xl">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div>
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wide">
              {isHi ? 'अनुमानित भाव' : 'Expected Price'}
            </span>
            <div className="text-lg font-black text-stone-900">
              ₹{simulatedScenario.expectedPricePerKg}/kg
            </div>
          </div>

          <div>
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wide">
              {isHi ? 'बिकने योग्य मात्रा' : 'Sellable Qty'}
            </span>
            <div className="text-lg font-black text-stone-900">
              {simulatedScenario.sellableQuantityKg} kg
            </div>
            <span className="text-[10px] text-rose-600 font-semibold">
              -{simulatedScenario.spoilagePercentage}% {isHi ? 'खराबी' : 'loss'}
            </span>
          </div>

          <div>
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wide">
              {isHi ? 'कुल खर्चे (भाड़ा+गोदाम)' : 'Total Costs'}
            </span>
            <div className="text-lg font-black text-rose-700">
              ₹{simulatedScenario.totalCosts.toLocaleString('en-IN')}
            </div>
          </div>

          <div className="bg-white p-2 rounded-xl shadow-2xs border border-emerald-300">
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wide">
              {isHi ? 'शुद्ध आय (Net Return)' : 'Expected Net'}
            </span>
            <div className="text-xl sm:text-2xl font-black text-emerald-950">
              ₹{simulatedScenario.expectedNetIncome.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        {/* Meters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-3 border-t border-emerald-200/80">
          <RiskMeter
            level={simulatedScenario.riskLevel}
            score={simulatedScenario.riskScore}
            reason={isHi ? simulatedScenario.hindiRiskReason : simulatedScenario.riskReason}
            lang={lang}
          />
          <ConfidenceMeter
            level={simulatedScenario.confidenceLevel}
            score={simulatedScenario.confidenceScore}
            reason={isHi ? simulatedScenario.hindiConfidenceReason : simulatedScenario.confidenceReason}
            lang={lang}
          />
        </div>
      </div>
    </div>
  );
}
