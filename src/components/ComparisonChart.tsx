import { Scenario, Language } from '../types';

interface ComparisonChartProps {
  scenarios: Scenario[];
  recommendedId: string;
  lang: Language;
  onSelectScenario: (scenario: Scenario) => void;
}

export function ComparisonChart({
  scenarios,
  recommendedId,
  lang,
  onSelectScenario,
}: ComparisonChartProps) {
  const isHi = lang === 'hi';

  const maxIncome = Math.max(...scenarios.map(s => s.expectedNetIncome), 1000);

  return (
    <div
      id="comparison-chart-container"
      className="bg-white border border-stone-200 rounded-3xl p-5 shadow-xs space-y-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-extrabold text-base text-stone-900">
            {isHi ? 'शुद्ध आय तुलना चार्ट' : 'Expected Net Income Comparison'}
          </h3>
          <p className="text-xs text-stone-500">
            {isHi ? 'सभी खर्च और खराबी काटकर वास्तविक बचत की तुलना' : 'Direct comparison of net take-home returns'}
          </p>
        </div>
        <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          {isHi ? 'शुद्ध आय (₹)' : 'Net Take-home (₹)'}
        </span>
      </div>

      {/* Horizontal Bar Chart for maximum mobile readability */}
      <div className="space-y-3 pt-2">
        {scenarios.map(s => {
          const isRec = s.id === recommendedId;
          const pct = Math.max(12, Math.round((s.expectedNetIncome / maxIncome) * 100));

          return (
            <div
              id={`chart-bar-row-${s.id}`}
              key={s.id}
              onClick={() => onSelectScenario(s)}
              className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                isRec
                  ? 'border-emerald-500 bg-emerald-50/50 shadow-xs'
                  : 'border-stone-100 bg-stone-50/50 hover:bg-stone-100'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="flex items-center gap-1.5 text-stone-800 flex-wrap">
                  {isRec ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-700 text-white">
                      <span>🛡️</span>
                      <span>{isHi ? 'सर्वोत्तम जोखिम-समायोजित' : 'Best Risk-Adjusted'}</span>
                    </span>
                  ) : s.isHighestIncome ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-600 text-white">
                      <span>⚡</span>
                      <span>{isHi ? 'उच्चतम आय' : 'Highest Income'}</span>
                    </span>
                  ) : null}
                  <span>{isHi ? s.hindiTitle : s.title}</span>
                </span>
                <span className="text-stone-900 font-extrabold text-sm">
                  ₹{s.expectedNetIncome.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Bar track */}
              <div className="w-full h-4 bg-stone-200/80 rounded-full overflow-hidden relative">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    isRec
                      ? 'bg-gradient-to-r from-emerald-500 to-emerald-700'
                      : 'bg-stone-400'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-stone-500 mt-1">
                <span>
                  {s.storageDays > 0 ? `${s.storageDays} ${isHi ? 'दिन' : 'days'} hold` : (isHi ? 'तुरंत बिक्री' : 'Immediate')} • {s.marketName.split(' ')[0]}
                </span>
                {s.netProfitDeltaAgainstSellNow !== 0 && (
                  <span
                    className={`font-bold ${
                      s.netProfitDeltaAgainstSellNow > 0
                        ? 'text-emerald-700'
                        : 'text-rose-600'
                    }`}
                  >
                    {s.netProfitDeltaAgainstSellNow > 0 ? '+' : ''}₹
                    {s.netProfitDeltaAgainstSellNow.toLocaleString('en-IN')} {isHi ? 'बनाम तुरंत' : 'vs now'}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
