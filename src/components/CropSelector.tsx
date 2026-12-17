import { useState } from 'react';
import { Search, PlusCircle } from 'lucide-react';
import { SAMPLE_CROPS } from '../data/crops';
import { Language } from '../types';

interface CropSelectorProps {
  selectedCropId: string;
  onSelectCrop: (cropId: string, customName?: string) => void;
  lang: Language;
}

export function CropSelector({
  selectedCropId,
  onSelectCrop,
  lang,
}: CropSelectorProps) {
  const isHi = lang === 'hi';
  const [searchTerm, setSearchTerm] = useState('');
  const [customName, setCustomName] = useState('');
  const [isAddingOther, setIsAddingOther] = useState(selectedCropId === 'other');

  const filteredCrops = SAMPLE_CROPS.filter(c => {
    const q = searchTerm.toLowerCase();
    return c.name.toLowerCase().includes(q) || c.hindiName.includes(q);
  });

  return (
    <div className="space-y-4" id="crop-selector-container">
      {/* Search Input */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          id="crop-search-input"
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder={isHi ? 'फसल खोजें (टमाटर, आलू, प्याज़, गेहूँ...)' : 'Search crop (Tomato, Potato, Onion, Wheat...)'}
          className="w-full pl-11 pr-4 py-3 bg-white border border-stone-300 rounded-xl text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm font-medium"
        />
      </div>

      {/* Grid of Crops */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {filteredCrops.map(crop => {
          const isSelected = selectedCropId === crop.id;
          return (
            <button
              id={`crop-card-${crop.id}`}
              key={crop.id}
              type="button"
              onClick={() => {
                setIsAddingOther(false);
                onSelectCrop(crop.id);
              }}
              className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border-2 transition-all cursor-pointer text-center relative ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/70 text-emerald-950 shadow-md ring-2 ring-emerald-400/50'
                  : 'border-stone-200 bg-white hover:border-emerald-300 hover:bg-stone-50 text-stone-800'
              }`}
            >
              <span className="text-3xl sm:text-4xl mb-2 select-none filter drop-shadow-xs">
                {crop.icon}
              </span>
              <span className="font-bold text-base leading-tight">
                {isHi ? crop.hindiName : crop.name}
              </span>
              <span className="text-[11px] text-stone-500 mt-0.5">
                {isHi ? crop.name : crop.hindiName}
              </span>
              <span className="text-[10px] font-semibold text-emerald-700 mt-1 px-2 py-0.5 bg-emerald-100/70 rounded-full">
                ~₹{crop.basePricePerKg}/kg
              </span>
            </button>
          );
        })}

        {/* Other Crop Option */}
        <button
          id="crop-card-other"
          type="button"
          onClick={() => {
            setIsAddingOther(true);
            onSelectCrop('other', customName || 'Other Crop');
          }}
          className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border-2 transition-all cursor-pointer text-center ${
            selectedCropId === 'other'
              ? 'border-emerald-600 bg-emerald-50/70 text-emerald-950 shadow-md ring-2 ring-emerald-400/50'
              : 'border-dashed border-stone-300 bg-stone-50/50 hover:border-emerald-400 hover:bg-white text-stone-700'
          }`}
        >
          <PlusCircle className="w-8 h-8 text-emerald-600 mb-2" />
          <span className="font-bold text-sm">
            {isHi ? 'अन्य फसल' : 'Other Crop'}
          </span>
          <span className="text-[11px] text-stone-500 mt-0.5">
            {isHi ? 'नाम दर्ज करें' : 'Enter name'}
          </span>
        </button>
      </div>

      {/* Custom Crop Input when Other is selected */}
      {isAddingOther && (
        <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-2xl animate-fade-in">
          <label htmlFor="custom-crop-input" className="block text-xs font-bold text-emerald-900 mb-1.5 uppercase tracking-wide">
            {isHi ? 'फसल का नाम लिखें:' : 'Enter Custom Crop Name:'}
          </label>
          <div className="flex gap-2">
            <input
              id="custom-crop-input"
              type="text"
              value={customName}
              onChange={e => {
                setCustomName(e.target.value);
                onSelectCrop('other', e.target.value);
              }}
              placeholder={isHi ? 'जैसे: खीरा, तरबूज, सोयाबीन...' : 'e.g., Cucumber, Watermelon, Soybeans...'}
              className="flex-1 px-3.5 py-2.5 bg-white border border-emerald-300 rounded-xl text-stone-900 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}
