import { Info } from 'lucide-react';
import { ConfidenceLevel, Language } from '../types';

interface ConfidenceMeterProps {
  level: ConfidenceLevel;
  score: number; // 0 - 100
  reason?: string;
  lang: Language;
  compact?: boolean;
}

export function ConfidenceMeter({
  level,
  score,
  reason,
  lang,
  compact = false,
}: ConfidenceMeterProps) {
  const isHi = lang === 'hi';

  const labelMap = {
    high: isHi ? 'उच्च विश्वसनीयता' : 'HIGH CONFIDENCE',
    medium: isHi ? 'मध्यम विश्वसनीयता' : 'MEDIUM CONFIDENCE',
    low: isHi ? 'कम विश्वसनीयता' : 'LOW CONFIDENCE',
  };

  const colorMap = {
    high: 'bg-teal-600',
    medium: 'bg-sky-600',
    low: 'bg-amber-500',
  };

  if (compact) {
    return (
      <div className="flex items-center gap-1.5" id={`confidence-compact-${score}`}>
        <div className="w-16 h-2 bg-stone-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${colorMap[level]}`}
            style={{ width: `${score}%` }}
          />
        </div>
        <span className="text-xs font-semibold text-stone-700 font-mono">
          {score}%
        </span>
      </div>
    );
  }

  return (
    <div
      id={`confidence-meter-box-${score}`}
      className="bg-stone-50 border border-stone-200 rounded-xl p-3 text-stone-800"
    >
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-600">
          <Info className="w-3.5 h-3.5 text-stone-500" />
          <span>{isHi ? 'डेटा विश्वसनीयता' : 'Data Confidence'}:</span>
          <span className="text-stone-900 font-extrabold">{labelMap[level]}</span>
        </div>
        <span className="text-xs font-bold font-mono text-stone-800 bg-stone-200/80 px-2 py-0.5 rounded-full">
          {score}%
        </span>
      </div>

      <div className="w-full h-2.5 bg-stone-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorMap[level]}`}
          style={{ width: `${score}%` }}
        />
      </div>

      {reason && (
        <p className="mt-1.5 text-xs text-stone-600 leading-relaxed">
          {reason}
        </p>
      )}
    </div>
  );
}
