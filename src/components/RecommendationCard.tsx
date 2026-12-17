import { useState } from 'react';
import { Sparkles, AlertCircle, TrendingUp, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { Scenario, Language } from '../types';
import { VoiceButton } from './VoiceButton';
import { RiskMeter } from './RiskMeter';
import { ConfidenceMeter } from './ConfidenceMeter';

interface RecommendationCardProps {
  scenario: Scenario;
  lang: Language;
  onGoToActionPlan: () => void;
}

export function RecommendationCard({
  scenario,
  lang,
  onGoToActionPlan,
}: RecommendationCardProps) {
  const isHi = lang === 'hi';
  const [showFullBreakdown, setShowFullBreakdown] = useState(true);

  const badgeLabel = scenario.recommendationBadge
    ? (isHi ? scenario.hindiRecommendationBadge || scenario.recommendationBadge : scenario.recommendationBadge)
    : (isHi ? 'सर्वोत्तम जोखिम-समायोजित विकल्प' : 'BEST RISK-ADJUSTED OPTION');

  // Text for TTS
  const speechText = isHi
    ? `${scenario.hindiRecommendationBadge || 'सर्वोत्तम जोखिम-समायोजित विकल्प'}: ${scenario.hindiTitle}। अनुमानित शुद्ध आय रुपये ${scenario.expectedNetIncome}। ${scenario.hindiWhyRecommended || scenario.hindiDescription}`
    : `${scenario.recommendationBadge || 'Best Risk-Adjusted Option'}: ${scenario.title}. Expected net income: Rupees ${scenario.expectedNetIncome}. ${scenario.whyRecommended || scenario.description}`;

  return (
    <div
      id="recommended-option-card"
      className="bg-gradient-to-b from-emerald-50 via-white to-white border-2 border-emerald-600 rounded-3xl p-5 sm:p-6 shadow-md relative overflow-hidden"
    >
      {/* Decorative accent top bar */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600" />

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mt-1 flex-wrap">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-700 text-white shadow-xs mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{badgeLabel}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900 leading-tight">
            {isHi ? scenario.hindiTitle : scenario.title}
          </h2>
          <p className="text-xs text-stone-600 font-medium mt-0.5">
            {isHi ? scenario.hindiDescription : scenario.description}
          </p>
        </div>

        {/* Audio TTS Button */}
        <VoiceButton
          textToSpeak={speechText}
          lang={lang}
          label={isHi ? 'सलाह सुनें' : 'Listen Advice'}
          size="md"
        />
      </div>

      {/* Big Net Income Hero */}
      <div className="my-5 p-4 bg-white/90 border border-emerald-200 rounded-2xl flex items-center justify-between gap-4 flex-wrap shadow-xs">
        <div>
          <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
            {isHi ? 'अनुमानित शुद्ध आय' : 'Expected Net Income'}
          </span>
          <div className="text-3xl sm:text-4xl font-black text-emerald-900 tracking-tight">
            ₹{scenario.expectedNetIncome.toLocaleString('en-IN')}
          </div>
          <span className="text-[11px] font-semibold text-emerald-700">
            {isHi ? 'सभी खर्च एवं संभावित खराबी काटकर' : 'After all transport, storage & spoilage deductions'}
          </span>
        </div>

        <div className="text-right">
          <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
            {isHi ? 'बिकने योग्य मात्रा' : 'Sellable Quantity'}
          </span>
          <div className="text-xl sm:text-2xl font-black text-stone-900">
            {scenario.sellableQuantityKg.toLocaleString('en-IN')}{' '}
            <span className="text-sm font-bold text-stone-500">kg</span>
          </div>
          <span className="text-[11px] text-stone-400">
            ({isHi ? 'कुल' : 'out of'} {scenario.totalQuantityKg} kg)
          </span>
        </div>
      </div>

      {/* Why is this recommended? Plain-language explanation */}
      <div className="p-4 bg-emerald-50/80 border border-emerald-200/90 rounded-2xl mb-4 space-y-3">
        <div>
          <div className="flex items-center gap-1.5 font-extrabold text-xs text-emerald-950 uppercase tracking-wide mb-1">
            <TrendingUp className="w-4 h-4 text-emerald-700" />
            <span>
              {isHi
                ? 'यह जोखिम-समायोजित विकल्प क्यों चुना गया?'
                : 'Why is this the Best Risk-Adjusted Option?'}
            </span>
          </div>
          <p className="text-sm text-emerald-900 leading-relaxed font-medium">
            {isHi ? scenario.hindiWhyRecommended : scenario.whyRecommended}
          </p>
        </div>

        {/* Explicit callout if a lower expected income option was selected */}
        {scenario.lowerIncomeExplanation && (
          <div className="p-3 bg-amber-50/90 border border-amber-200 rounded-xl text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-extrabold text-amber-900 uppercase tracking-wide">
              <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span>
                {isHi
                  ? 'उच्चतम आय विकल्प की तुलना में स्पष्टीकरण'
                  : 'Comparison: Why Lower Expected Income was Selected'}
              </span>
            </div>
            <p className="text-stone-700 leading-relaxed">
              {isHi ? scenario.hindiLowerIncomeExplanation : scenario.lowerIncomeExplanation}
            </p>
          </div>
        )}
      </div>

      {/* Risk & Confidence side-by-side */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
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

      {/* Transparent Waterfall Cost Breakdown */}
      <div className="border border-stone-200 rounded-2xl overflow-hidden bg-white shadow-xs">
        <button
          id="toggle-waterfall-btn"
          type="button"
          onClick={() => setShowFullBreakdown(!showFullBreakdown)}
          className="w-full px-4 py-3 bg-stone-50 hover:bg-stone-100 flex items-center justify-between text-xs font-bold text-stone-700 uppercase tracking-wide cursor-pointer transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <Info className="w-4 h-4 text-stone-500" />
            {isHi ? 'आय और खर्च का पारदर्शी हिसाब देखें' : 'Transparent Net Return Waterfall'}
          </span>
          {showFullBreakdown ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>

        {showFullBreakdown && (
          <div className="p-4 space-y-2 text-sm text-stone-800 divide-y divide-stone-100">
            {/* Selling price */}
            <div className="flex justify-between py-1">
              <span className="text-stone-600 font-medium">
                {isHi ? 'अपेक्षित मंडी भाव' : 'Expected Market Price'}:
              </span>
              <span className="font-bold text-stone-900">
                ₹{scenario.expectedPricePerKg} / kg
              </span>
            </div>

            {/* Gross Mandi Revenue */}
            <div className="flex justify-between py-1">
              <span className="text-stone-600 font-medium">
                {isHi ? 'मंडी में कुल बिक्री (Gross Value)' : 'Gross Produce Value'}:
              </span>
              <span className="font-extrabold text-stone-900">
                ₹{scenario.grossRevenue.toLocaleString('en-IN')}
              </span>
            </div>

            {/* Deductions */}
            <div className="flex justify-between py-1 text-rose-700">
              <span className="font-medium">
                − {isHi ? 'वाहन भाड़ा' : 'Transport Cost'} ({scenario.transportOption}):
              </span>
              <span className="font-bold">
                − ₹{scenario.transportCost.toLocaleString('en-IN')}
              </span>
            </div>

            {scenario.storageCost > 0 && (
              <div className="flex justify-between py-1 text-rose-700">
                <span className="font-medium">
                  − {isHi ? 'भंडारण खर्च' : 'Storage Cost'} ({scenario.storageDays} {isHi ? 'दिन' : 'days'}):
                </span>
                <span className="font-bold">
                  − ₹{scenario.storageCost.toLocaleString('en-IN')}
                </span>
              </div>
            )}

            <div className="flex justify-between py-1 text-rose-700">
              <span className="font-medium">
                − {isHi ? 'मंडी सेस व हैंडलिंग' : 'Handling & Mandi Cess'}:
              </span>
              <span className="font-bold">
                − ₹{scenario.miscCost.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="flex justify-between py-1 text-stone-500 text-xs">
              <span>
                {isHi ? 'खराबी से अनुमानित नुकसान' : 'Estimated Spoilage Loss'} ({scenario.spoilagePercentage}%):
              </span>
              <span>
                {scenario.spoilageKg} kg (~₹{(scenario.spoilageKg * scenario.expectedPricePerKg).toFixed(0)})
              </span>
            </div>

            {/* Final Net Total */}
            <div className="flex justify-between pt-2.5 font-black text-base text-emerald-950">
              <span>{isHi ? 'अंतिम शुद्ध आय (Net Return)' : 'Final Net Income'}:</span>
              <span className="text-emerald-800 text-lg">
                ₹{scenario.expectedNetIncome.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Action Plan Button */}
      <div className="mt-5 flex justify-end">
        <button
          id="rec-action-plan-btn"
          type="button"
          onClick={onGoToActionPlan}
          className="w-full sm:w-auto px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
        >
          <span>{isHi ? 'अब क्या कदम उठाएं? देखें' : 'What Should I Do Now? →'}</span>
        </button>
      </div>
    </div>
  );
}
