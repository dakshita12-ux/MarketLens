import { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { HarvestInput, Language } from '../types';
import { CropSelector } from './CropSelector';
import { QuantityInput } from './QuantityInput';
import { ConditionSelector } from './ConditionSelector';
import { StorageSelector } from './StorageSelector';
import { MarketSelector } from './MarketSelector';
import { TransportSelector } from './TransportSelector';
import { SAMPLE_CROPS } from '../data/crops';
import { SAMPLE_MARKETS } from '../data/markets';
import { TRANSPORT_CONFIGS } from '../config/assumptions';
import { normalizeQuantityToKg } from '../services/simulationService';

interface HarvestDecisionWizardProps {
  initialInput: HarvestInput;
  lang: Language;
  onSimulate: (input: HarvestInput) => void;
  onCancel: () => void;
}

export function HarvestDecisionWizard({
  initialInput,
  lang,
  onSimulate,
  onCancel,
}: HarvestDecisionWizardProps) {
  const isHi = lang === 'hi';
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [input, setInput] = useState<HarvestInput>(initialInput);

  const selectedCrop = SAMPLE_CROPS.find(c => c.id === input.cropId) || SAMPLE_CROPS[0];
  const totalKg = normalizeQuantityToKg(input.quantity, input.unit);

  const handleNext = () => {
    if (step < 4) setStep((step + 1) as any);
  };

  const handleBack = () => {
    if (step > 1) setStep((step - 1) as any);
    else onCancel();
  };

  const handleSubmit = () => {
    onSimulate(input);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 sm:py-6 space-y-6" id="decision-wizard-container">
      {/* Step Progress Bar */}
      <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-xs">
        <div className="flex items-center justify-between text-xs font-black text-emerald-800 uppercase tracking-wider mb-2">
          <span>{isHi ? `चरण ${step} / 4` : `STEP ${step} OF 4`}</span>
          <span className="text-stone-500 font-semibold">
            {step === 1 && (isHi ? 'फसल एवं मात्रा' : 'Crop & Quantity')}
            {step === 2 && (isHi ? 'भंडारण विकल्प' : 'Storage Options')}
            {step === 3 && (isHi ? 'मंडी एवं वाहन' : 'Market & Transport')}
            {step === 4 && (isHi ? 'पुष्टि एवं गणना' : 'Confirm & Review')}
          </span>
        </div>

        {/* 4 segmented bars */}
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map(s => (
            <div
              key={s}
              className={`h-2 rounded-full transition-all duration-300 ${
                s <= step ? 'bg-emerald-600' : 'bg-stone-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Step Content */}
      <div className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-7 shadow-xs">
        {/* STEP 1: CROP & QUANTITY & CONDITION */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in" id="wizard-step-1">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 leading-tight">
                {isHi ? 'आपने कौन सी फसल काटी है?' : 'What did you harvest?'}
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                {isHi ? 'फसल, काटी गई मात्रा और उसकी गुणवत्ता का चयन करें' : 'Select the crop type, harvested quantity, and current condition'}
              </p>
            </div>

            {/* Crop Selector */}
            <CropSelector
              selectedCropId={input.cropId}
              onSelectCrop={(cropId, customName) =>
                setInput({ ...input, cropId, customCropName: customName })
              }
              lang={lang}
            />

            {/* Quantity Input */}
            <div className="pt-2 border-t border-stone-100">
              <QuantityInput
                quantity={input.quantity}
                unit={input.unit}
                onChangeQuantity={quantity => setInput({ ...input, quantity })}
                onChangeUnit={unit => setInput({ ...input, unit })}
                lang={lang}
              />
            </div>

            {/* Condition Selector */}
            <div className="pt-2 border-t border-stone-100">
              <ConditionSelector
                condition={input.condition}
                onChangeCondition={condition => setInput({ ...input, condition })}
                lang={lang}
              />
            </div>
          </div>
        )}

        {/* STEP 2: STORAGE */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in" id="wizard-step-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 leading-tight">
                {isHi ? 'फसल रखने की क्या सुविधा है?' : 'Where can you keep this crop?'}
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                {isHi ? 'उपलब्ध भंडारण साधन और रोकने की संभावित अवधि चुनें' : 'Choose available storage facility and planned holding duration'}
              </p>
            </div>

            <StorageSelector
              storageOption={input.storageOption}
              storageDays={input.storageDays}
              totalKg={totalKg}
              onChangeStorageOption={storageOption => setInput({ ...input, storageOption })}
              onChangeStorageDays={storageDays => setInput({ ...input, storageDays })}
              lang={lang}
            />
          </div>
        )}

        {/* STEP 3: MARKETS & TRANSPORT */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in" id="wizard-step-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 leading-tight">
                {isHi ? 'आसपास की मंडियां और परिवहन' : 'Nearby Markets & Transport'}
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                {isHi ? 'विकल्पों में शामिल करने हेतु मंडियां और अपना वाहन साधन चुनें' : 'Select mandis to compare and your transport mode to estimate freight costs'}
              </p>
            </div>

            {/* Market selector */}
            <MarketSelector
              selectedMarketIds={input.selectedMarketIds}
              onToggleMarket={marketId => {
                const exists = input.selectedMarketIds.includes(marketId);
                let next = exists
                  ? input.selectedMarketIds.filter(id => id !== marketId)
                  : [...input.selectedMarketIds, marketId];
                if (next.length === 0) next = [marketId]; // keep at least one
                setInput({ ...input, selectedMarketIds: next });
              }}
              cropId={input.cropId}
              lang={lang}
            />

            {/* Transport selector */}
            <div className="pt-2 border-t border-stone-100">
              <TransportSelector
                transportOption={input.transportOption}
                onChangeTransport={transportOption => setInput({ ...input, transportOption })}
                lang={lang}
              />
            </div>
          </div>
        )}

        {/* STEP 4: CONFIRM & SIMULATE */}
        {step === 4 && (
          <div className="space-y-6 animate-fade-in" id="wizard-step-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 leading-tight">
                {isHi ? 'दर्ज विवरण की पुष्टि करें' : 'Confirm Decision Parameters'}
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                {isHi ? 'परिदृश्यों की तुलना करने से पहले अपने विवरण जांच लें' : 'Review your input summary before generating post-harvest options'}
              </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200">
                <span className="font-bold text-stone-500 uppercase tracking-wide">
                  {isHi ? 'फसल एवं मात्रा' : 'Crop & Quantity'}
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-2xl">{selectedCrop.icon}</span>
                  <div>
                    <div className="font-extrabold text-sm text-stone-900">
                      {input.quantity} {input.unit}{' '}
                      ({isHi ? selectedCrop.hindiName : selectedCrop.name})
                    </div>
                    <div className="text-stone-500 text-[11px]">
                      {totalKg} kg total
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200">
                <span className="font-bold text-stone-500 uppercase tracking-wide">
                  {isHi ? 'गुणवत्ता' : 'Crop Condition'}
                </span>
                <div className="font-extrabold text-sm text-stone-900 mt-1 capitalize">
                  {input.condition === 'good' ? '😊 Good' : input.condition === 'average' ? '😐 Average' : '😟 Poor'}
                </div>
                <div className="text-stone-500 text-[11px] mt-0.5">
                  {isHi ? 'कटाई की तारीख: आज' : 'Harvest date: Today'}
                </div>
              </div>

              <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200">
                <span className="font-bold text-stone-500 uppercase tracking-wide">
                  {isHi ? 'भंडारण' : 'Storage Facility'}
                </span>
                <div className="font-extrabold text-sm text-stone-900 mt-1 capitalize">
                  {input.storageOption.replace('_', ' ')}
                </div>
                <div className="text-emerald-800 font-bold text-[11px] mt-0.5">
                  {input.storageDays} {isHi ? 'दिन रोकने का विकल्प' : 'days duration'}
                </div>
              </div>

              <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200">
                <span className="font-bold text-stone-500 uppercase tracking-wide">
                  {isHi ? 'परिवहन वाहन' : 'Transport Vehicle'}
                </span>
                <div className="font-extrabold text-sm text-stone-900 mt-1 capitalize">
                  {TRANSPORT_CONFIGS[input.transportOption].icon} {input.transportOption.replace('_', ' ')}
                </div>
                <div className="text-stone-500 text-[11px] mt-0.5">
                  {input.selectedMarketIds.length} {isHi ? 'मंडियां चुनी गईं' : 'mandis selected'}
                </div>
              </div>
            </div>

            {/* Model calculations note */}
            <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-2xl text-xs text-emerald-950 flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">
                  {isHi ? 'मॉडल तैयार है:' : 'Simulation Model Ready:'}
                </span>
                <p className="mt-0.5 leading-relaxed text-emerald-900">
                  {isHi
                    ? 'बटन दबाते ही 4 परिदृश्यों में खराबी, वाहन भाड़ा और भंडारण लागत काटकर शुद्ध आय का विश्लेषण दिखाया जाएगा।'
                    : 'Click below to compare Sell Now, Storage, and Distant Mandi scenarios with complete net return, risk, and confidence ratings.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Navigation Buttons */}
        <div className="mt-7 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
          <button
            id="wizard-back-btn"
            type="button"
            onClick={handleBack}
            className="py-3 px-5 rounded-xl font-bold text-xs sm:text-sm text-stone-700 hover:bg-stone-100 border border-stone-300 transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isHi ? 'पीछे' : 'Back'}</span>
          </button>

          {step < 4 ? (
            <button
              id="wizard-next-btn"
              type="button"
              onClick={handleNext}
              className="py-3 px-6 rounded-xl font-extrabold text-xs sm:text-sm bg-emerald-700 hover:bg-emerald-800 text-white transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
            >
              <span>{isHi ? 'आगे बढ़ें' : 'Next'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              id="wizard-simulate-btn"
              type="button"
              onClick={handleSubmit}
              className="py-3.5 px-6 rounded-xl font-black text-sm bg-emerald-700 hover:bg-emerald-800 text-white shadow-md transition-all cursor-pointer flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isHi ? 'सर्वोत्तम विकल्प देखें' : 'SEE BEST OPTIONS'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
