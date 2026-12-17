import { useState } from 'react';
import { ArrowLeft, Sliders, BarChart3, LayoutGrid, CheckCircle, Info, Sparkles } from 'lucide-react';
import { Scenario, HarvestInput, Language } from '../types';
import { ScenarioCard } from './ScenarioCard';
import { RecommendationCard } from './RecommendationCard';
import { ComparisonChart } from './ComparisonChart';
import { WhatIfSimulator } from './WhatIfSimulator';
import { ActionPlan } from './ActionPlan';
import { SAMPLE_CROPS } from '../data/crops';

interface DecisionDashboardProps {
  scenarios: Scenario[];
  recommendedScenario: Scenario;
  input: HarvestInput;
  lang: Language;
  onBackToWizard: () => void;
  onSaveDecision: () => void;
  isSaved: boolean;
  onSelectScenarioDetails: (scenario: Scenario) => void;
}

export function DecisionDashboard({
  scenarios,
  recommendedScenario,
  input,
  lang,
  onBackToWizard,
  onSaveDecision,
  isSaved,
  onSelectScenarioDetails,
}: DecisionDashboardProps) {
  const isHi = lang === 'hi';
  const [activeTab, setActiveTab] = useState<'cards' | 'chart' | 'simulator' | 'action'>('cards');

  const crop = SAMPLE_CROPS.find(c => c.id === input.cropId) || SAMPLE_CROPS[0];

  return (
    <div className="max-w-4xl mx-auto px-4 py-5 space-y-6" id="decision-dashboard">
      {/* Top Breadcrumb & Nav */}
      <div className="flex items-center justify-between gap-2">
        <button
          id="dashboard-back-btn"
          type="button"
          onClick={onBackToWizard}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-stone-600 hover:text-stone-900 hover:bg-stone-100 border border-stone-200 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isHi ? 'इनपुट बदलें' : 'Adjust Inputs'}</span>
        </button>

        <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-500">
          <span>{crop.icon} {input.quantity} {input.unit} {isHi ? crop.hindiName : crop.name}</span>
          <span>•</span>
          <span className="text-emerald-700 font-bold capitalize">{input.condition}</span>
        </div>
      </div>

      {/* Main Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
          {isHi ? 'आपके लिए सर्वोत्तम उपलब्ध विकल्प' : 'Your Best Available Options'}
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          {isHi
            ? 'आपकी फसल, मात्रा, दूरी और खराबी जोखिम के आधार पर 4 पूर्ण परिदृश्यों की तुलना'
            : 'Complete scenario comparison balancing expected prices, storage, transit costs, and spoilage risks'}
        </p>
      </div>

      {/* Tab Navigation Controls */}
      <div className="flex items-center gap-1.5 p-1 bg-stone-200/70 rounded-2xl border border-stone-300 overflow-x-auto no-scrollbar">
        <button
          id="tab-cards-btn"
          type="button"
          onClick={() => setActiveTab('cards')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'cards'
              ? 'bg-white text-emerald-950 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
          <span>{isHi ? 'सिफ़ारिश व कार्ड्स' : 'Overview & Cards'}</span>
        </button>

        <button
          id="tab-simulator-btn"
          type="button"
          onClick={() => setActiveTab('simulator')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'simulator'
              ? 'bg-white text-emerald-950 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>{isHi ? 'क्या-अगर सिम्युलेटर' : 'What-If Simulator'}</span>
        </button>

        <button
          id="tab-chart-btn"
          type="button"
          onClick={() => setActiveTab('chart')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'chart'
              ? 'bg-white text-emerald-950 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>{isHi ? 'मुनाफा तुलना चार्ट' : 'Comparison Chart'}</span>
        </button>

        <button
          id="tab-action-btn"
          type="button"
          onClick={() => setActiveTab('action')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'action'
              ? 'bg-white text-emerald-950 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <CheckCircle className="w-4 h-4" />
          <span>{isHi ? 'अब क्या करें?' : 'Action Plan'}</span>
        </button>
      </div>

      {/* Tab 1: Cards & Recommendation */}
      {activeTab === 'cards' && (
        <div className="space-y-6 animate-fade-in" id="dashboard-tab-cards">
          {/* Hero Recommendation Card */}
          <RecommendationCard
            scenario={recommendedScenario}
            lang={lang}
            onGoToActionPlan={() => setActiveTab('action')}
          />

          {/* Section Divider */}
          <div className="flex items-center justify-between pt-2">
            <h3 className="font-extrabold text-lg text-stone-900">
              {isHi ? 'सभी 4 परिदृश्यों की तुलना' : 'All 4 Complete Scenarios'}
            </h3>
            <span className="text-xs text-stone-500 font-medium">
              {isHi ? 'विवरण देखने हेतु कार्ड पर टैप करें' : 'Tap any card for detailed audit'}
            </span>
          </div>

          {/* 4 Scenario Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {scenarios.map(sc => (
              <ScenarioCard
                key={sc.id}
                scenario={sc}
                isRecommended={sc.id === recommendedScenario.id}
                onSelect={() => onSelectScenarioDetails(sc)}
                lang={lang}
              />
            ))}
          </div>

          {/* Quick Bar Chart Preview */}
          <ComparisonChart
            scenarios={scenarios}
            recommendedId={recommendedScenario.id}
            lang={lang}
            onSelectScenario={sc => onSelectScenarioDetails(sc)}
          />
        </div>
      )}

      {/* Tab 2: What-If Simulator */}
      {activeTab === 'simulator' && (
        <div className="animate-fade-in" id="dashboard-tab-simulator">
          <WhatIfSimulator
            initialInput={input}
            lang={lang}
            onApplyScenarioAsDecision={sc => {
              onSelectScenarioDetails(sc);
            }}
          />
        </div>
      )}

      {/* Tab 3: Full Comparison Chart */}
      {activeTab === 'chart' && (
        <div className="space-y-5 animate-fade-in" id="dashboard-tab-chart">
          <ComparisonChart
            scenarios={scenarios}
            recommendedId={recommendedScenario.id}
            lang={lang}
            onSelectScenario={sc => onSelectScenarioDetails(sc)}
          />

          {/* Detailed tabular comparison */}
          <div className="bg-white rounded-3xl p-5 border border-stone-200 shadow-xs overflow-x-auto">
            <h4 className="font-extrabold text-sm text-stone-900 mb-3">
              {isHi ? 'परिदृश्य मैट्रिक्स तुलना' : 'Detailed Scenario Breakdown Matrix'}
            </h4>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-stone-200 text-stone-500 font-bold uppercase">
                  <th className="py-2 pr-2">{isHi ? 'विकल्प' : 'Scenario'}</th>
                  <th className="py-2 px-2">{isHi ? 'भाव' : 'Price'}</th>
                  <th className="py-2 px-2">{isHi ? 'बिकने योग्य' : 'Sellable'}</th>
                  <th className="py-2 px-2">{isHi ? 'भाड़ा' : 'Freight'}</th>
                  <th className="py-2 px-2">{isHi ? 'भंडारण' : 'Storage'}</th>
                  <th className="py-2 px-2">{isHi ? 'जोखिम' : 'Risk'}</th>
                  <th className="py-2 pl-2 text-right">{isHi ? 'शुद्ध आय' : 'Net'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {scenarios.map(s => (
                  <tr key={s.id} className={s.id === recommendedScenario.id ? 'bg-emerald-50/70 font-bold' : ''}>
                    <td className="py-3 pr-2 font-bold text-stone-900 flex items-center gap-1">
                      {s.id === recommendedScenario.id && <span>🏆</span>}
                      <span>{isHi ? s.hindiTitle : s.title}</span>
                    </td>
                    <td className="py-3 px-2">₹{s.expectedPricePerKg}</td>
                    <td className="py-3 px-2">{s.sellableQuantityKg} kg</td>
                    <td className="py-3 px-2 text-rose-700">₹{s.transportCost}</td>
                    <td className="py-3 px-2 text-rose-700">₹{s.storageCost}</td>
                    <td className="py-3 px-2 uppercase">{s.riskLevel}</td>
                    <td className="py-3 pl-2 text-right font-black text-emerald-950 text-sm">
                      ₹{s.expectedNetIncome.toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Action Plan & Share */}
      {activeTab === 'action' && (
        <div className="animate-fade-in" id="dashboard-tab-action">
          <ActionPlan
            scenario={recommendedScenario}
            input={input}
            lang={lang}
            onSaveDecision={onSaveDecision}
            isSaved={isSaved}
          />
        </div>
      )}

      {/* Section: About this estimate / Data Transparency */}
      <div className="p-4 bg-stone-100/90 rounded-2xl border border-stone-200/80 text-xs text-stone-600 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-stone-800">
            {isHi ? 'इस अनुमान के बारे में स्पष्टीकरण (About this estimate):' : 'About this estimate:'}
          </span>
          <p className="leading-relaxed text-[11px] text-stone-500">
            {isHi
              ? 'मार्केटलेंस मंडी भाव, भंडारण लागत, वाहन भाड़ा और अनुमानित खराबी के आधार पर संभावित परिणामों की गणना करता है। वास्तविक मंडी नीलामी, आवक और मौसम के आधार पर अंतिम आय में अंतर हो सकता है।'
              : 'MarketLens uses market price data, storage assumptions, transport costs and estimated spoilage to calculate possible outcomes. Actual prices, losses and costs may differ.'}
          </p>
        </div>
      </div>
    </div>
  );
}
