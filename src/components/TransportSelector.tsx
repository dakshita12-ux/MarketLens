import { TransportType, Language } from '../types';
import { TRANSPORT_CONFIGS, TRANSPORT_LOSS_RATES } from '../config/assumptions';

interface TransportSelectorProps {
  transportOption: TransportType;
  onChangeTransport: (trans: TransportType) => void;
  lang: Language;
}

export function TransportSelector({
  transportOption,
  onChangeTransport,
  lang,
}: TransportSelectorProps) {
  const isHi = lang === 'hi';

  const transports: {
    id: TransportType;
    lossRate: number;
  }[] = [
    { id: 'tractor', lossRate: TRANSPORT_LOSS_RATES.tractor },
    { id: 'tempo', lossRate: TRANSPORT_LOSS_RATES.tempo },
    { id: 'truck', lossRate: TRANSPORT_LOSS_RATES.truck },
    { id: 'no_vehicle', lossRate: TRANSPORT_LOSS_RATES.no_vehicle },
  ];

  return (
    <div className="space-y-2.5" id="transport-selector-container">
      <label className="block text-xs font-bold text-stone-600 uppercase tracking-wide">
        {isHi ? 'परिवहन का साधन चुनें:' : 'Transport Vehicle / Freight:'}
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {transports.map(t => {
          const config = TRANSPORT_CONFIGS[t.id];
          const isSelected = transportOption === t.id;

          return (
            <button
              id={`transport-option-${t.id}`}
              key={t.id}
              type="button"
              onClick={() => onChangeTransport(t.id)}
              className={`p-3.5 rounded-2xl border-2 text-left flex items-start gap-3 transition-all cursor-pointer ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/70 shadow-md ring-2 ring-emerald-400/50'
                  : 'border-stone-200 bg-white hover:border-stone-300'
              }`}
            >
              <span className="text-3xl select-none shrink-0 mt-0.5">
                {config.icon}
              </span>
              <div className="flex-1">
                <div className="font-bold text-sm text-stone-900 leading-tight">
                  {isHi ? config.hindiName : config.name}
                </div>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap text-xs">
                  <span className="px-2 py-0.5 rounded-md bg-stone-100 font-semibold text-stone-700">
                    {isHi ? 'क्षमता' : 'Cap'}: {config.capacityKg} kg
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 font-semibold border border-amber-200">
                    {isHi ? 'रास्ते में हानि' : 'Transit Loss'}: {(t.lossRate * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="text-[11px] text-stone-500 mt-1">
                  {isHi ? 'दर' : 'Rate'}: ₹{config.baseFee} + ₹{config.perKmFee}/km
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
