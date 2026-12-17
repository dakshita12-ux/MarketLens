import { Sun, Home, Warehouse, Snowflake } from 'lucide-react';
import { StorageType, Language } from '../types';
import { STORAGE_COSTS_PER_KG_DAY } from '../config/assumptions';

interface StorageSelectorProps {
  storageOption: StorageType;
  storageDays: number;
  totalKg: number;
  onChangeStorageOption: (opt: StorageType) => void;
  onChangeStorageDays: (days: number) => void;
  lang: Language;
}

export function StorageSelector({
  storageOption,
  storageDays,
  totalKg,
  onChangeStorageOption,
  onChangeStorageDays,
  lang,
}: StorageSelectorProps) {
  const isHi = lang === 'hi';

  const storageCards: {
    id: StorageType;
    title: string;
    hindiTitle: string;
    desc: string;
    hindiDesc: string;
    icon: typeof Sun;
    color: string;
    costRate: number;
  }[] = [
    {
      id: 'none',
      title: 'No Storage (Open)',
      hindiTitle: 'कोई भंडारण नहीं (खुला)',
      desc: 'Keep in field/under tree. High spoilage rate.',
      hindiDesc: 'खेत या पेड़ की छांव में। सबसे अधिक खराब होने का जोखिम।',
      icon: Sun,
      color: 'text-amber-600 bg-amber-50',
      costRate: STORAGE_COSTS_PER_KG_DAY.none,
    },
    {
      id: 'room',
      title: 'Home Room / Veranda',
      hindiTitle: 'घर का कमरा / बरामदा',
      desc: 'Shaded, ventilated, dry room. Low cost.',
      hindiDesc: 'छायादार, हवादार, सूखा कमरा। न्यूनतम खर्च।',
      icon: Home,
      color: 'text-emerald-700 bg-emerald-50',
      costRate: STORAGE_COSTS_PER_KG_DAY.room,
    },
    {
      id: 'warehouse',
      title: 'Shed / Mandi Warehouse',
      hindiTitle: 'मंडी गोदाम / शेड',
      desc: 'Standard covered warehouse with aeration.',
      hindiDesc: 'हवादार पक्का शेड या सरकारी/निजी गोदाम।',
      icon: Warehouse,
      color: 'text-blue-700 bg-blue-50',
      costRate: STORAGE_COSTS_PER_KG_DAY.warehouse,
    },
    {
      id: 'cold_storage',
      title: 'Cold Storage (शीतगृह)',
      hindiTitle: 'कोल्ड स्टोरेज (शीतगृह)',
      desc: 'Chilled environment (2°C-8°C). Best preservation.',
      hindiDesc: 'शीत-नियंत्रित वातावरण (2°C-8°C)। सबसे सुरक्षित।',
      icon: Snowflake,
      color: 'text-cyan-700 bg-cyan-50',
      costRate: STORAGE_COSTS_PER_KG_DAY.cold_storage,
    },
  ];

  const durationPresets = [0, 3, 7];

  const dailyCost = STORAGE_COSTS_PER_KG_DAY[storageOption] * totalKg;
  const totalStorageCost = Math.round(dailyCost * storageDays);

  return (
    <div className="space-y-5" id="storage-selector-container">
      {/* Storage Options */}
      <div>
        <label className="block text-xs font-bold text-stone-600 uppercase tracking-wide mb-2">
          {isHi ? 'भंडारण सुविधा चुनें:' : 'Select Storage Option:'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {storageCards.map(s => {
            const isSelected = storageOption === s.id;
            const Icon = s.icon;
            return (
              <button
                id={`storage-card-${s.id}`}
                key={s.id}
                type="button"
                onClick={() => {
                  onChangeStorageOption(s.id);
                  if (s.id === 'none' && storageDays > 3) {
                    onChangeStorageDays(1);
                  }
                }}
                className={`p-3.5 rounded-2xl border-2 text-left flex items-start gap-3 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50/70 shadow-md ring-2 ring-emerald-400/50'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <div className={`p-2.5 rounded-xl shrink-0 ${s.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-sm text-stone-900 leading-tight">
                    {isHi ? s.hindiTitle : s.title}
                  </div>
                  <div className="text-xs text-stone-500 mt-1 leading-snug">
                    {isHi ? s.hindiDesc : s.desc}
                  </div>
                  <div className="text-[11px] font-semibold text-emerald-800 mt-1.5">
                    {s.costRate === 0
                      ? isHi ? 'निःशुल्क (₹0)' : 'Free (₹0)'
                      : `₹${(s.costRate * 100).toFixed(0)} / quintal / day`}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Storage Duration */}
      <div className="p-4 bg-white border border-stone-200 rounded-2xl shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <label htmlFor="storage-days-slider" className="text-xs font-bold text-stone-700 uppercase tracking-wide">
            {isHi ? 'कितने दिन फसल रोक सकते हैं?' : 'How many days can you keep it?'}
          </label>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-900 font-mono">
            {storageDays} {isHi ? 'दिन' : 'Days'}
          </span>
        </div>

        {/* Preset Buttons */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          {durationPresets.map(days => (
            <button
              id={`storage-preset-${days}`}
              key={days}
              type="button"
              onClick={() => onChangeStorageDays(days)}
              className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                storageDays === days
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
              }`}
            >
              {days === 0 ? (isHi ? '0 दिन (आज)' : '0 Days (Today)') : `${days} ${isHi ? 'दिन' : 'Days'}`}
            </button>
          ))}
          <button
            id="storage-preset-custom"
            type="button"
            onClick={() => onChangeStorageDays(storageDays > 7 ? storageDays : 5)}
            className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
              storageDays > 0 && !durationPresets.includes(storageDays)
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            {isHi ? 'कस्टम' : 'Custom'}
          </button>
        </div>

        {/* Slider */}
        <div className="space-y-1">
          <input
            id="storage-days-slider"
            type="range"
            min="0"
            max="14"
            step="1"
            value={storageDays}
            onChange={e => onChangeStorageDays(parseInt(e.target.value, 10))}
            className="w-full h-2.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
          />
          <div className="flex justify-between text-[11px] text-stone-400 font-medium px-1">
            <span>0 {isHi ? 'दिन' : 'Days'}</span>
            <span>3 {isHi ? 'दिन' : 'Days'}</span>
            <span>7 {isHi ? 'दिन' : 'Days'}</span>
            <span>14 {isHi ? 'दिन' : 'Days'}</span>
          </div>
        </div>

        {/* Cost estimate notice */}
        <div className="mt-3.5 pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
          <span className="text-stone-500 font-medium">
            {isHi ? 'अनुमानित कुल भंडारण खर्च:' : 'Estimated total storage cost:'}
          </span>
          <span className="font-extrabold text-stone-900 text-sm">
            ₹{totalStorageCost.toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </div>
  );
}
