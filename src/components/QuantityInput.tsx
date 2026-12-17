import { Minus, Plus } from 'lucide-react';
import { CropUnit, Language } from '../types';

interface QuantityInputProps {
  quantity: number;
  unit: CropUnit;
  onChangeQuantity: (qty: number) => void;
  onChangeUnit: (unit: CropUnit) => void;
  lang: Language;
}

export function QuantityInput({
  quantity,
  unit,
  onChangeQuantity,
  onChangeUnit,
  lang,
}: QuantityInputProps) {
  const isHi = lang === 'hi';

  const units: { id: CropUnit; label: string; sub: string }[] = [
    { id: 'kg', label: isHi ? 'किग्रा' : 'kg', sub: '1 kg' },
    { id: 'quintal', label: isHi ? 'क्विंटल' : 'Quintal', sub: '100 kg' },
    { id: 'ton', label: isHi ? 'टन' : 'Ton', sub: '1000 kg' },
  ];

  const quickIncrements = [
    { label: '+50', value: 50 },
    { label: '+100', value: 100 },
    { label: '+500', value: 500 },
    { label: '+1000', value: 1000 },
  ];

  const handleStep = (amount: number) => {
    const next = Math.max(1, quantity + amount);
    onChangeQuantity(next);
  };

  return (
    <div className="space-y-4" id="quantity-input-container">
      {/* Unit Selector Pills */}
      <div>
        <label className="block text-xs font-bold text-stone-600 mb-2 uppercase tracking-wide">
          {isHi ? 'इकाई (मापने की इकाई चुनें):' : 'Select Unit:'}
        </label>
        <div className="grid grid-cols-3 gap-2">
          {units.map(u => {
            const isSelected = unit === u.id;
            return (
              <button
                id={`unit-btn-${u.id}`}
                key={u.id}
                type="button"
                onClick={() => onChangeUnit(u.id)}
                className={`py-2.5 px-3 rounded-xl font-bold text-sm border-2 transition-all cursor-pointer flex flex-col items-center justify-center ${
                  isSelected
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                    : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
                }`}
              >
                <span>{u.label}</span>
                <span className={`text-[10px] font-normal ${isSelected ? 'text-emerald-100' : 'text-stone-400'}`}>
                  ({u.sub})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Quantity Stepper & Numeric Input */}
      <div className="p-4 bg-white border border-stone-200 rounded-2xl shadow-xs">
        <label htmlFor="harvest-quantity-input" className="block text-xs font-bold text-stone-600 mb-2 uppercase tracking-wide text-center">
          {isHi ? 'काटी गई कुल मात्रा' : 'Harvested Quantity'}
        </label>

        <div className="flex items-center justify-between gap-3">
          {/* Decrement */}
          <button
            id="qty-decrement-btn"
            type="button"
            onClick={() => handleStep(-10)}
            className="w-12 h-12 rounded-xl bg-stone-100 hover:bg-stone-200 active:scale-95 text-stone-700 flex items-center justify-center font-bold text-xl border border-stone-300 transition-all cursor-pointer"
            aria-label="Decrease quantity"
          >
            <Minus className="w-6 h-6" />
          </button>

          {/* Large display & input */}
          <div className="flex-1 text-center">
            <input
              id="harvest-quantity-input"
              type="number"
              min="1"
              max="50000"
              value={quantity || ''}
              onChange={e => {
                const val = parseInt(e.target.value, 10);
                onChangeQuantity(isNaN(val) ? 0 : Math.max(0, val));
              }}
              className="w-full text-center font-black text-3xl sm:text-4xl text-stone-900 bg-transparent focus:outline-none focus:ring-0 tracking-tight"
            />
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
              {unit === 'quintal' ? (isHi ? 'क्विंटल' : 'Quintals') : unit === 'ton' ? (isHi ? 'टन' : 'Tons') : (isHi ? 'किलोग्राम' : 'Kilograms')}
            </span>
          </div>

          {/* Increment */}
          <button
            id="qty-increment-btn"
            type="button"
            onClick={() => handleStep(10)}
            className="w-12 h-12 rounded-xl bg-emerald-100 hover:bg-emerald-200 active:scale-95 text-emerald-800 flex items-center justify-center font-bold text-xl border border-emerald-300 transition-all cursor-pointer"
            aria-label="Increase quantity"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>

        {/* Quick Stepper Pills */}
        <div className="flex items-center justify-center gap-2 mt-4 pt-3 border-t border-stone-100 flex-wrap">
          <span className="text-xs text-stone-400 font-medium">
            {isHi ? 'त्वरित जोड़ें:' : 'Quick add:'}
          </span>
          {quickIncrements.map(inc => (
            <button
              id={`quick-add-${inc.value}`}
              key={inc.value}
              type="button"
              onClick={() => handleStep(inc.value)}
              className="px-2.5 py-1 text-xs font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg border border-stone-200 cursor-pointer transition-colors"
            >
              {inc.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
