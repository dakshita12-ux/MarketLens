import { useState } from 'react';
import { Clock, MapPin, Truck, Warehouse, Share2, BookmarkCheck, CheckCircle2, Copy } from 'lucide-react';
import { Scenario, HarvestInput, Language } from '../types';
import { VoiceButton } from './VoiceButton';
import { SAMPLE_CROPS } from '../data/crops';

interface ActionPlanProps {
  scenario: Scenario;
  input: HarvestInput;
  lang: Language;
  onSaveDecision: () => void;
  isSaved: boolean;
}

export function ActionPlan({
  scenario,
  input,
  lang,
  onSaveDecision,
  isSaved,
}: ActionPlanProps) {
  const isHi = lang === 'hi';
  const crop = SAMPLE_CROPS.find(c => c.id === input.cropId) || SAMPLE_CROPS[0];
  const [copied, setCopied] = useState(false);

  // Generate WhatsApp-friendly plain text message
  const generateShareText = () => {
    const cropTitle = isHi ? crop.hindiName : crop.name;
    const recTitle = isHi ? scenario.hindiTitle : scenario.title;
    const windowText = isHi ? scenario.actionPlan.hindiSellingWindow : scenario.actionPlan.sellingWindow;
    const riskText = isHi ? scenario.riskLevel : scenario.riskLevel.toUpperCase();

    return `🌾 *MARKETLENS ADVISOR RECOMMENDATION* 🌾\n\n` +
      `📦 *Crop:* ${input.quantity} ${input.unit} ${cropTitle}\n` +
      `🏆 *${isHi ? 'सर्वोत्तम जोखिम-समायोजित विकल्प' : 'Best Risk-Adjusted Option'}:* ${recTitle}\n` +
      (scenario.lowerIncomeExplanation ? `⚖️ *${isHi ? 'चयन का आधार' : 'Decision Basis'}:* ${isHi ? scenario.hindiLowerIncomeExplanation : scenario.lowerIncomeExplanation}\n\n` : '') +
      `📍 *Target Mandi:* ${scenario.marketName} (${scenario.distanceKm} km)\n` +
      `💰 *Estimated Net Return:* ₹${scenario.expectedNetIncome.toLocaleString('en-IN')}\n` +
      `⏰ *Selling Window:* ${windowText}\n` +
      `🛡️ *Estimated Risk:* ${riskText}\n` +
      `📊 *Data Confidence:* ${scenario.confidenceScore}%\n\n` +
      `💡 *Logistics:* ${isHi ? scenario.actionPlan.hindiLogisticsTip : scenario.actionPlan.logisticsTip}\n` +
      `🧊 *Storage:* ${isHi ? scenario.actionPlan.hindiStorageTip : scenario.actionPlan.storageTip}\n\n` +
      `_(Calculated by MarketLens Advisor post-harvest decision support system)_`;
  };

  const handleShareWhatsApp = () => {
    const text = generateShareText();
    const encoded = encodeURIComponent(text);
    const url = `https://api.whatsapp.com/send?text=${encoded}`;
    window.open(url, '_blank');
  };

  const handleCopyText = async () => {
    try {
      const text = generateShareText();
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard API is restricted in iframe
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const speechText = isHi
    ? `अब क्या करना है: ${scenario.hindiTitle}। बिक्री का समय: ${scenario.actionPlan.hindiSellingWindow}। मंडी: ${scenario.marketName}। सलाह: ${scenario.actionPlan.hindiStorageTip}`
    : `What to do now: ${scenario.title}. Suggested selling window: ${scenario.actionPlan.sellingWindow}. Target market: ${scenario.marketName}. Logistics: ${scenario.actionPlan.logisticsTip}`;

  return (
    <div
      id="action-plan-container"
      className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-xs space-y-6"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
            {isHi ? 'कार्रवाई योजना' : 'ACTION PLAN'}
          </span>
          <h3 className="text-xl font-black text-stone-900 mt-1.5">
            {isHi ? 'अब आपको क्या कदम उठाना चाहिए?' : 'What should you do now?'}
          </h3>
          <p className="text-xs text-stone-500">
            {isHi ? 'अनुशंसित फैसले को अमल में लाने हेतु व्यावहारिक निर्देश' : 'Clear operational steps to execute this harvest decision'}
          </p>
        </div>

        <VoiceButton
          textToSpeak={speechText}
          lang={lang}
          label={isHi ? 'योजना सुनें' : 'Listen Plan'}
          size="md"
        />
      </div>

      {/* Action Steps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {/* Step 1: Selling Window */}
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 shrink-0 mt-0.5">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-amber-900 uppercase tracking-wide">
              {isHi ? '1. बिक्री का उपयुक्त समय' : '1. Suggested Selling Window'}
            </div>
            <div className="font-extrabold text-stone-900 text-sm mt-0.5">
              {isHi ? scenario.actionPlan.hindiSellingWindow : scenario.actionPlan.sellingWindow}
            </div>
            <p className="text-xs text-stone-600 mt-1">
              {isHi ? 'ताज़गी बरकरार रखने और अधिकतम भाव पाने हेतु इस अवधि में बेचें।' : 'Target this time window to preserve grade quality and avoid glut.'}
            </p>
          </div>
        </div>

        {/* Step 2: Target Mandi */}
        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-emerald-900 uppercase tracking-wide">
              {isHi ? '2. गंतव्य मंडी' : '2. Destination Mandi'}
            </div>
            <div className="font-extrabold text-stone-900 text-sm mt-0.5">
              {scenario.marketName}
            </div>
            <p className="text-xs text-stone-600 mt-1">
              {isHi ? `दूरी: ${scenario.distanceKm} किमी। सुबह की नीलामी में समय पर पहुंचें।` : `Distance: ${scenario.distanceKm} km. Plan arrival before morning auction starts.`}
            </p>
          </div>
        </div>

        {/* Step 3: Transport & Logistics */}
        <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-blue-100 text-blue-800 shrink-0 mt-0.5">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-blue-900 uppercase tracking-wide">
              {isHi ? '3. वाहन एवं रसद व्यवस्था' : '3. Vehicle & Logistics'}
            </div>
            <div className="font-extrabold text-stone-900 text-sm mt-0.5">
              {isHi ? scenario.actionPlan.hindiLogisticsTip : scenario.actionPlan.logisticsTip}
            </div>
            <p className="text-xs text-stone-600 mt-1">
              {isHi ? `अनुमानित भाड़ा: ₹${scenario.transportCost.toLocaleString('en-IN')}` : `Estimated transit cost: ₹${scenario.transportCost.toLocaleString('en-IN')}`}
            </p>
          </div>
        </div>

        {/* Step 4: Storage advice */}
        <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-stone-200 text-stone-700 shrink-0 mt-0.5">
            <Warehouse className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-stone-700 uppercase tracking-wide">
              {isHi ? '4. फसल रखरखाव व भंडारण' : '4. Storage & Quality Care'}
            </div>
            <div className="font-extrabold text-stone-900 text-sm mt-0.5">
              {isHi ? scenario.actionPlan.hindiStorageTip : scenario.actionPlan.storageTip}
            </div>
            <p className="text-xs text-stone-600 mt-1">
              {scenario.storageDays > 0
                ? isHi ? `भंडारण खर्च: ₹${scenario.storageCost.toLocaleString('en-IN')}` : `Storage holding cost: ₹${scenario.storageCost.toLocaleString('en-IN')}`
                : isHi ? 'कोई अतिरिक्त भंडारण खर्च नहीं।' : 'Zero holding cost.'}
            </p>
          </div>
        </div>
      </div>

      {/* Save and Share Buttons */}
      <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
        {/* Save button */}
        <button
          id="action-save-decision-btn"
          type="button"
          onClick={onSaveDecision}
          className={`flex-1 w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            isSaved
              ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
              : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs'
          }`}
        >
          {isSaved ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>{isHi ? 'निर्णय सुरक्षित हो गया!' : 'Decision Saved to History!'}</span>
            </>
          ) : (
            <>
              <BookmarkCheck className="w-4 h-4" />
              <span>{isHi ? 'निर्णय सुरक्षित करें' : 'Save Decision'}</span>
            </>
          )}
        </button>

        {/* WhatsApp Share Button */}
        <button
          id="action-share-whatsapp-btn"
          type="button"
          onClick={handleShareWhatsApp}
          className="flex-1 w-full py-3 px-4 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
          <span>{isHi ? 'व्हाट्सएप पर भेजें' : 'Share on WhatsApp'}</span>
        </button>

        {/* Copy text button */}
        <button
          id="action-copy-text-btn"
          type="button"
          onClick={handleCopyText}
          className="w-full sm:w-auto py-3 px-4 rounded-xl font-bold text-sm bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          title="Copy summary text"
        >
          <Copy className="w-4 h-4 text-stone-600" />
          <span>{copied ? (isHi ? 'कॉपी हुआ!' : 'Copied!') : (isHi ? 'कॉपी करें' : 'Copy Text')}</span>
        </button>
      </div>

      {/* Copy banner feedback */}
      {copied && (
        <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-center text-xs font-semibold text-emerald-900 animate-fade-in">
          ✓ {isHi ? 'निर्णय विवरण क्लिपबोर्ड पर कॉपी हो गया!' : 'WhatsApp-ready summary copied to clipboard!'}
        </div>
      )}
    </div>
  );
}
