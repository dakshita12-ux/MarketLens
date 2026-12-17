import { ShieldAlert, ShieldCheck, ShieldQuestion } from 'lucide-react';
import { RiskLevel, Language } from '../types';

interface RiskMeterProps {
  level: RiskLevel;
  score?: number;
  reason?: string;
  lang: Language;
  compact?: boolean;
}

export function RiskMeter({
  level,
  score,
  reason,
  lang,
  compact = false,
}: RiskMeterProps) {
  const isHi = lang === 'hi';

  const config = {
    low: {
      color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      dot: 'bg-emerald-500',
      label: isHi ? 'कम जोखिम' : 'LOW RISK',
      icon: ShieldCheck,
      iconColor: 'text-emerald-600',
    },
    medium: {
      color: 'bg-amber-100 text-amber-900 border-amber-300',
      dot: 'bg-amber-500',
      label: isHi ? 'मध्यम जोखिम' : 'MEDIUM RISK',
      icon: ShieldQuestion,
      iconColor: 'text-amber-600',
    },
    high: {
      color: 'bg-rose-100 text-rose-900 border-rose-300',
      dot: 'bg-rose-500',
      label: isHi ? 'उच्च जोखिम' : 'HIGH RISK',
      icon: ShieldAlert,
      iconColor: 'text-rose-600',
    },
  }[level];

  const Icon = config.icon;

  if (compact) {
    return (
      <span
        id={`risk-badge-${level}`}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${config.color}`}
      >
        <span className={`w-2 h-2 rounded-full ${config.dot}`} />
        <span>{config.label}</span>
      </span>
    );
  }

  return (
    <div
      id={`risk-meter-container-${level}`}
      className={`rounded-xl p-3 border ${config.color} transition-all`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className={`w-4 h-4 ${config.iconColor}`} />
          <span className="text-xs font-bold uppercase tracking-wide">
            {isHi ? 'अनुमानित जोखिम' : 'Estimated Risk'}:
          </span>
          <span className="font-extrabold text-sm">{config.label}</span>
        </div>
        {score !== undefined && (
          <span className="text-xs opacity-75 font-mono">
            {score}/100
          </span>
        )}
      </div>
      {reason && (
        <p className="mt-1.5 text-xs leading-relaxed opacity-90">
          {reason}
        </p>
      )}
    </div>
  );
}
