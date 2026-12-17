import { useState, useEffect, MouseEvent } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { voiceService, VoiceState } from '../services/voiceService';
import { Language } from '../types';

interface VoiceButtonProps {
  textToSpeak: string;
  lang: Language;
  label?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function VoiceButton({
  textToSpeak,
  lang,
  label,
  className = '',
  size = 'md',
}: VoiceButtonProps) {
  const [voiceState, setVoiceState] = useState<VoiceState>({
    isSpeaking: false,
    supported: true,
  });

  useEffect(() => {
    const unsubscribe = voiceService.subscribe(setVoiceState);
    return () => unsubscribe();
  }, []);

  const handleClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (voiceState.isSpeaking) {
      voiceService.stop();
    } else {
      voiceService.speak(textToSpeak, lang);
    }
  };

  if (!voiceState.supported) return null;

  const sizeClasses = {
    sm: 'p-1.5 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2.5 text-base',
  };

  return (
    <button
      id={`voice-btn-${textToSpeak.slice(0, 10).replace(/\s+/g, '-')}`}
      type="button"
      onClick={handleClick}
      aria-label={voiceState.isSpeaking ? 'Stop speaking' : 'Listen aloud'}
      className={`inline-flex items-center gap-1.5 rounded-full font-medium transition-all shadow-xs cursor-pointer ${
        voiceState.isSpeaking
          ? 'bg-amber-500 text-white ring-4 ring-amber-200 animate-pulse'
          : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-300'
      } ${sizeClasses[size]} ${className}`}
      title={voiceState.isSpeaking ? 'Click to stop' : 'Listen in audio'}
    >
      {voiceState.isSpeaking ? (
        <>
          <VolumeX className="w-4 h-4 animate-bounce" />
          {label && <span>{lang === 'hi' ? 'रोकें' : 'Stop'}</span>}
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 text-emerald-700" />
          {label && <span>{label}</span>}
        </>
      )}
    </button>
  );
}
