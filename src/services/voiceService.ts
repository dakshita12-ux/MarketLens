/**
 * Browser Text-to-Speech (TTS) Service using window.speechSynthesis
 * Designed for low-literacy farmer accessibility with Hindi & English voice selection
 */

export interface VoiceState {
  isSpeaking: boolean;
  supported: boolean;
}

class VoiceService {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private listeners: Set<(state: VoiceState) => void> = new Set();
  private isSpeaking = false;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public isSupported(): boolean {
    return this.synth !== null;
  }

  public subscribe(listener: (state: VoiceState) => void): () => void {
    this.listeners.add(listener);
    listener({ isSpeaking: this.isSpeaking, supported: this.isSupported() });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    const state: VoiceState = {
      isSpeaking: this.isSpeaking,
      supported: this.isSupported(),
    };
    this.listeners.forEach(l => l(state));
  }

  public stop(): void {
    if (!this.synth) return;
    this.synth.cancel();
    this.isSpeaking = false;
    this.notify();
  }

  public speak(text: string, lang: 'en' | 'hi' = 'en'): void {
    if (!this.synth) return;

    this.stop(); // Stop any currently playing audio

    // Clean text: strip emojis, asterisk, special characters
    const cleanText = text
      .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '')
      .replace(/₹/g, 'Rupees ')
      .trim();

    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = lang === 'hi' ? 0.92 : 0.95; // Slightly slower for clarity
    utterance.pitch = 1.0;

    // Pick appropriate voice
    const voices = this.synth.getVoices();
    if (lang === 'hi') {
      utterance.lang = 'hi-IN';
      const hiVoice = voices.find(v => v.lang.includes('hi') || v.name.toLowerCase().includes('hindi'));
      if (hiVoice) utterance.voice = hiVoice;
    } else {
      utterance.lang = 'en-IN';
      const enVoice = voices.find(v => v.lang.includes('en-IN') || v.lang.includes('en-GB') || v.lang.includes('en-US'));
      if (enVoice) utterance.voice = enVoice;
    }

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.notify();
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.notify();
    };

    utterance.onerror = () => {
      this.isSpeaking = false;
      this.notify();
    };

    this.currentUtterance = utterance;
    this.synth.speak(utterance);
  }
}

export const voiceService = new VoiceService();
