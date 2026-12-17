import { X, MapPin, Calendar, Truck, Warehouse, TrendingUp, ShieldAlert, Sparkles } from 'lucide-react';
import { Scenario, Language } from '../types';
import { RiskMeter } from './RiskMeter';
import { ConfidenceMeter } from './ConfidenceMeter';
import { VoiceButton } from './VoiceButton';

interface ScenarioDetailsModalProps {
  scenario: Scenario;
  isRecommended: boolean;
  lang: Language;
  onClose: () => void;
  onSelectAction: () => void;
}

export function ScenarioDetailsModal({
  scenario,
  isRecommended,
  lang,
  onClose,
  onSelectAction,
}: ScenarioDetailsModalProps) {
  const isHi = lang === 'hi';

  const speechText = isHi
    ? `${scenario.hindiTitle}। अनुमानित शुद्ध आय: रुपये ${scenario.expectedNetIncome}। ${scenario.hindiWhyRecommended || scenario.hindiDescription}`
    : `${scenario.title}. Expected net income: Rupees ${scenario.expectedNetIncome}. ${scenario.whyRecommended || scenario.description}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4">
      <div
        id="scenario-details-modal"
        className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-stone-100 flex items-start justify-between bg-stone-50">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-stone-200 text-stone-700">
                {isHi ? scenario.hindiBadge : scenario.badge}
              </span>
              {isRecommended ? (
                <span className="text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-emerald-700 text-white flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{isHi ? (scenario.hindiRecommendationBadge || 'सर्वोत्तम जोखिम-समायोजित') : (scenario.recommendationBadge || 'Best Risk-Adjusted Option')}</span>
                </span>
              ) : scenario.isHighestIncome ? (
                <span className="text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-amber-600 text-white flex items-center gap-1">
                  <span>⚡</span>
                  <span>{isHi ? 'उच्चतम संभावित आय (अधिक जोखिम)' : 'Highest Net Income (Higher Risk)'}</span>
                </span>
              ) : null}
            </div>
            <h3 className="font-extrabold text-lg text-stone-900 mt-1">
              {isHi ? scenario.hindiTitle : scenario.title}
            </h3>
          </div>
          <button
            id="close-scenario-details-btn"
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {/* Audio TTS */}
          <div className="flex justify-end">
            <VoiceButton textToSpeak={speechText} lang={lang} label={isHi ? 'विवरण सुनें' : 'Listen Details'} />
          </div>

          {/* Income Hero */}
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wide">
                {isHi ? 'अनुमानित शुद्ध आय' : 'Expected Net Income'}
              </span>
              <div className="text-3xl font-black text-emerald-950">
                ₹{scenario.expectedNetIncome.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wide">
                {isHi ? 'बिकने योग्य मात्रा' : 'Sellable Qty'}
              </span>
              <div className="text-xl font-bold text-stone-900">
                {scenario.sellableQuantityKg} kg
              </div>
              <span className="text-[10px] text-rose-600 font-semibold">
                -{scenario.spoilageKg} kg ({scenario.spoilagePercentage}%) loss
              </span>
            </div>
          </div>

          {/* Explanation if lower income was selected */}
          {scenario.lowerIncomeExplanation && isRecommended && (
            <div className="p-3 bg-amber-50/90 border border-amber-200 rounded-2xl text-xs space-y-1">
              <div className="font-extrabold text-amber-900 uppercase tracking-wide">
                {isHi
                  ? 'उच्चतम आय विकल्प की तुलना में स्पष्टीकरण:'
                  : 'Why Lower Expected Income was Selected:'}
              </div>
              <p className="text-stone-700 leading-relaxed">
                {isHi ? scenario.hindiLowerIncomeExplanation : scenario.lowerIncomeExplanation}
              </p>
            </div>
          )}

          {/* Waterfall items */}
          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2 text-xs">
            <div className="font-bold text-stone-700 uppercase tracking-wide mb-2">
              {isHi ? 'लागत और राजस्व का ब्योरा' : 'Financial Breakdown'}
            </div>
            <div className="flex justify-between py-1 border-b border-stone-200/60">
              <span className="text-stone-600">{isHi ? 'अपेक्षित भाव' : 'Expected Rate'}:</span>
              <span className="font-bold text-stone-900">₹{scenario.expectedPricePerKg}/kg</span>
            </div>
            <div className="flex justify-between py-1 border-b border-stone-200/60">
              <span className="text-stone-600">{isHi ? 'मंडी में कुल बिक्री' : 'Gross Value'}:</span>
              <span className="font-bold text-stone-900">₹{scenario.grossRevenue.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-stone-200/60 text-rose-700">
              <span>− {isHi ? 'वाहन भाड़ा' : 'Transport'}:</span>
              <span className="font-bold">− ₹{scenario.transportCost.toLocaleString('en-IN')}</span>
            </div>
            {scenario.storageCost > 0 && (
              <div className="flex justify-between py-1 border-b border-stone-200/60 text-rose-700">
                <span>− {isHi ? 'भंडारण खर्च' : 'Storage'}:</span>
                <span className="font-bold">− ₹{scenario.storageCost.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between py-1 border-b border-stone-200/60 text-rose-700">
              <span>− {isHi ? 'मंडी हैंडलिंग व सेस' : 'Mandi Handling'}:</span>
              <span className="font-bold">− ₹{scenario.miscCost.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between pt-1 font-black text-sm text-emerald-950">
              <span>{isHi ? 'अंतिम शुद्ध आय' : 'Net Take-Home'}:</span>
              <span className="text-emerald-800">₹{scenario.expectedNetIncome.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Risk & Confidence */}
          <div className="space-y-2">
            <RiskMeter
              level={scenario.riskLevel}
              score={scenario.riskScore}
              reason={isHi ? scenario.hindiRiskReason : scenario.riskReason}
              lang={lang}
            />
            <ConfidenceMeter
              level={scenario.confidenceLevel}
              score={scenario.confidenceScore}
              reason={isHi ? scenario.hindiConfidenceReason : scenario.confidenceReason}
              lang={lang}
            />
          </div>

          {/* Logistics Guidance */}
          <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-2xl text-xs space-y-1">
            <div className="font-bold text-blue-900 uppercase">
              {isHi ? 'रसद एवं भंडारण सुझाव' : 'Logistics & Handling'}
            </div>
            <p className="text-stone-700">
              {isHi ? scenario.actionPlan.hindiLogisticsTip : scenario.actionPlan.logisticsTip}
            </p>
            <p className="text-stone-600 text-[11px] pt-1">
              {isHi ? scenario.actionPlan.hindiStorageTip : scenario.actionPlan.storageTip}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-100 flex items-center justify-end gap-2">
          <button
            id="close-details-footer-btn"
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer"
          >
            {isHi ? 'बंद करें' : 'Close'}
          </button>
          <button
            id="modal-select-action-btn"
            type="button"
            onClick={() => {
              onClose();
              onSelectAction();
            }}
            className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-emerald-700 hover:bg-emerald-800 text-white transition-colors cursor-pointer shadow-xs"
          >
            {isHi ? 'कार्रवाई योजना देखें' : 'View Action Plan'}
          </button>
        </div>
      </div>
    </div>
  );
}
