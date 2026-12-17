import { CropCondition, Language } from '../types';

interface ConditionSelectorProps {
  condition: CropCondition;
  onChangeCondition: (cond: CropCondition) => void;
  lang: Language;
}

export function ConditionSelector({
  condition,
  onChangeCondition,
  lang,
}: ConditionSelectorProps) {
  const isHi = lang === 'hi';

  const conditions: {
    id: CropCondition;
    emoji: string;
    title: string;
    hindiTitle: string;
    desc: string;
    hindiDesc: string;
    color: string;
    borderActive: string;
  }[] = [
    {
      id: 'good',
      emoji: '😊',
      title: 'Good Quality',
      hindiTitle: 'उत्कृष्ट (Good)',
      desc: 'Freshly harvested, firm, undamaged, mature',
      hindiDesc: 'ताजी कटी, कड़क, बिना दाग-धब्बे, स्वस्थ फसल',
      color: 'bg-emerald-50 text-emerald-950',
      borderActive: 'border-emerald-600 ring-2 ring-emerald-400/50 bg-emerald-50/80',
    },
    {
      id: 'average',
      emoji: '😐',
      title: 'Average Quality',
      hindiTitle: 'सामान्य (Average)',
      desc: 'Minor blemishes, mixed size, moderate ripeness',
      hindiDesc: 'हल्के दाग, मिला-जुला आकार, सामान्य पकाव',
      color: 'bg-amber-50 text-amber-950',
      borderActive: 'border-amber-500 ring-2 ring-amber-300 bg-amber-50/80',
    },
    {
      id: 'poor',
      emoji: '😟',
      title: 'Poor / Overripe',
      hindiTitle: 'कमजोर (Poor)',
      desc: 'Soft, bruised, overripe, requires rapid sale',
      hindiDesc: 'ज्यादा पकी, चोटिल, शीघ्र खराब होने की स्थिति',
      color: 'bg-rose-50 text-rose-950',
      borderActive: 'border-rose-500 ring-2 ring-rose-300 bg-rose-50/80',
    },
  ];

  return (
    <div className="space-y-2.5" id="condition-selector-container">
      <label className="block text-xs font-bold text-stone-600 uppercase tracking-wide">
        {isHi ? 'फसल की गुणवत्ता (Condition):' : 'Crop Condition:'}
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {conditions.map(c => {
          const isSelected = condition === c.id;
          return (
            <button
              id={`condition-option-${c.id}`}
              key={c.id}
              type="button"
              onClick={() => onChangeCondition(c.id)}
              className={`flex items-start gap-3 p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                isSelected
                  ? c.borderActive
                  : 'bg-white border-stone-200 hover:border-stone-300 text-stone-800'
              }`}
            >
              <span className="text-3xl select-none shrink-0 mt-0.5">
                {c.emoji}
              </span>
              <div>
                <div className="font-bold text-sm leading-tight text-stone-900">
                  {isHi ? c.hindiTitle : c.title}
                </div>
                <div className="text-xs text-stone-500 mt-1 leading-snug">
                  {isHi ? c.hindiDesc : c.desc}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
