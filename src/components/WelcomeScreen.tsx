import { useState } from 'react';
import { Sprout, ArrowRight, Sparkles, Volume2, ShieldCheck, Scale, Languages, Check } from 'lucide-react';
import { Language, UserRole } from '../types';

interface WelcomeScreenProps {
  lang: Language;
  onSelectLanguage: (lang: Language) => void;
  onStartDecision: (role: UserRole) => void;
  onLoadDemo: () => void;
}

export function WelcomeScreen({
  lang,
  onSelectLanguage,
  onStartDecision,
  onLoadDemo,
}: WelcomeScreenProps) {
  const isHi = lang === 'hi';
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      icon: Scale,
      title: isHi ? 'तुलना करें: अभी बेचें, रोकें या दूसरी मंडी जाएं' : 'Compare: Sell, Store or Transport',
      desc: isHi
        ? 'स्थानीय मंडी में तुरंत बिक्री बनाम फसल 3 दिन रोककर रखना या 35 किमी दूर बड़ी मंडी ले जाने के शुद्ध मुनाफे की तुलना करें।'
        : 'Evaluate immediate local sale versus holding in storage or hauling to a higher-rate regional terminal market.',
      color: 'bg-emerald-100 text-emerald-800',
    },
    {
      icon: ShieldCheck,
      title: isHi ? 'अनुमानित शुद्ध आय और जोखिम देखें' : 'See Expected Income and Risk',
      desc: isHi
        ? 'वाहन भाड़ा, भंडारण शुल्क और खराबी का नुकसान काटकर वास्तविक शुद्ध बचत और जोखिम स्तर का सटीक आकलन प्राप्त करें।'
        : 'Transparent cost deductions for transit, storage holding, and spoilage losses with balanced risk and confidence ratings.',
      color: 'bg-amber-100 text-amber-800',
    },
    {
      icon: Volume2,
      title: isHi ? 'अपनी भाषा में पूरी सलाह सुनें' : 'Listen to Recommendations Aloud',
      desc: isHi
        ? 'स्पीकर आइकन पर टैप करें और बिना पढ़े हिंदी या अंग्रेजी में पूरी सिफ़ारिश और व्यावहारिक निर्देश बोलकर सुनें।'
        : 'Tap the audio speaker icon anytime to hear recommendations and logistics instructions spoken aloud in Hindi or English.',
      color: 'bg-blue-100 text-blue-800',
    },
  ];

  const CurrentSlideIcon = slides[activeSlide].icon;

  return (
    <div className="min-h-[92vh] flex flex-col justify-between py-6 px-4 max-w-lg mx-auto" id="welcome-screen">
      {/* Top bar with Language Switcher */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center">
            <Sprout className="w-5 h-5" />
          </div>
          <span className="font-bold text-stone-900 text-sm">
            {isHi ? 'मार्केटलेंस' : 'MarketLens'}
          </span>
        </div>

        {/* Language selector toggle */}
        <div className="inline-flex rounded-xl bg-stone-200/80 p-1 border border-stone-300">
          <button
            id="welcome-lang-en"
            type="button"
            onClick={() => onSelectLanguage('en')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              lang === 'en'
                ? 'bg-white text-emerald-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            English
          </button>
          <button
            id="welcome-lang-hi"
            type="button"
            onClick={() => onSelectLanguage('hi')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              lang === 'hi'
                ? 'bg-white text-emerald-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            हिंदी
          </button>
        </div>
      </div>

      {/* Hero section */}
      <div className="my-6 text-center space-y-3">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-tr from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-600/20 mb-2">
          <Sprout className="w-11 h-11" />
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight leading-tight">
          {isHi ? 'मार्केटलेंस एडवाइज़र' : 'MarketLens Advisor'}
        </h1>

        <p className="text-base sm:text-lg font-bold text-emerald-800">
          “{isHi ? 'फसल कटाई के बाद सही फैसला लें।' : 'Make the right post-harvest decision.'}”
        </p>

        <p className="text-xs sm:text-sm text-stone-600 max-w-sm mx-auto leading-relaxed">
          {isHi
            ? 'अभी बेचना, रोककर रखना या दूसरी मंडी ले जाना — तुलना करें और अपने लिए सर्वोत्तम विकल्प चुनें।'
            : 'Compare selling now, storing, or transporting your crop to another market with complete net return calculations.'}
        </p>
      </div>

      {/* 3-Step Interactive Onboarding Carousel */}
      <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between text-xs text-stone-400 font-bold uppercase tracking-wider">
          <span>{isHi ? 'अवलोकन' : 'Core Features'}</span>
          <span>{activeSlide + 1} / 3</span>
        </div>

        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-2xl shrink-0 ${slides[activeSlide].color}`}>
            <CurrentSlideIcon className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-extrabold text-stone-900 text-sm leading-snug">
              {slides[activeSlide].title}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {slides[activeSlide].desc}
            </p>
          </div>
        </div>

        {/* Carousel indicators */}
        <div className="flex items-center justify-between pt-2 border-t border-stone-100">
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveSlide(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeSlide === i ? 'w-6 bg-emerald-600' : 'w-2 bg-stone-300'
                }`}
              />
            ))}
          </div>

          <button
            id="next-slide-btn"
            type="button"
            onClick={() => setActiveSlide((activeSlide + 1) % 3)}
            className="text-xs font-bold text-emerald-800 hover:text-emerald-950 cursor-pointer"
          >
            {isHi ? 'अगला →' : 'Next →'}
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5 pt-4">
        <button
          id="welcome-start-farmer-btn"
          type="button"
          onClick={() => onStartDecision('farmer')}
          className="w-full py-4 px-6 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base rounded-2xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 group"
        >
          <span>{isHi ? 'निर्णय शुरू करें' : 'Start Decision'}</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <button
          id="welcome-continue-extension-btn"
          type="button"
          onClick={() => onStartDecision('extension_worker')}
          className="w-full py-3.5 px-6 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-sm rounded-2xl border border-stone-200 transition-colors cursor-pointer flex items-center justify-center gap-2"
        >
          <span>{isHi ? 'कृषि विस्तार कार्यकर्ता के रूप में जारी रखें' : 'Continue as Extension Worker'}</span>
        </button>

        {/* Fast-track Hackathon Demo Trigger */}
        <button
          id="welcome-load-demo-btn"
          type="button"
          onClick={onLoadDemo}
          className="w-full py-3 px-4 bg-amber-50 hover:bg-amber-100 text-amber-950 font-extrabold text-xs rounded-xl border border-amber-300 transition-colors cursor-pointer flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>{isHi ? '⚡ जज डेमो परिदृश्य लोड करें (1000 किग्रा टमाटर)' : '⚡ Load Hackathon Demo Scenario (1000kg Tomatoes)'}</span>
        </button>
      </div>
    </div>
  );
}
