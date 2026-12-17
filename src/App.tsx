import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { WelcomeScreen } from './components/WelcomeScreen';
import { HomeScreen } from './components/HomeScreen';
import { HarvestDecisionWizard } from './components/HarvestDecisionWizard';
import { DecisionDashboard } from './components/DecisionDashboard';
import { PreviousDecisionsModal } from './components/PreviousDecisionsModal';
import { MarketPriceModal } from './components/MarketPriceModal';
import { ScenarioDetailsModal } from './components/ScenarioDetailsModal';
import {
  HarvestInput,
  Language,
  UserRole,
  Scenario,
  DecisionRecord,
} from './types';
import { generateAllScenarios } from './services/simulationService';
import { SAMPLE_MARKETS } from './data/markets';

const STORAGE_KEY_DECISIONS = 'marketlens_advisor_decisions_v1';
const STORAGE_KEY_LANG = 'marketlens_lang';
const STORAGE_KEY_ROLE = 'marketlens_role';

const INITIAL_HARVEST_INPUT: HarvestInput = {
  cropId: 'tomato',
  quantity: 1000,
  unit: 'kg',
  condition: 'good',
  harvestDate: new Date().toISOString().split('T')[0],
  storageOption: 'room',
  storageDays: 3,
  selectedMarketIds: ['market_a', 'market_b', 'market_c'],
  transportOption: 'tempo',
};

export default function App() {
  // Navigation & Role State
  const [screen, setScreen] = useState<'welcome' | 'home' | 'wizard' | 'dashboard'>('welcome');
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem(STORAGE_KEY_LANG) as Language) || 'en';
  });
  const [role, setRole] = useState<UserRole>(() => {
    return (localStorage.getItem(STORAGE_KEY_ROLE) as UserRole) || 'farmer';
  });

  // Current Working Input & Simulation Result
  const [harvestInput, setHarvestInput] = useState<HarvestInput>(INITIAL_HARVEST_INPUT);
  const [simulationScenarios, setSimulationScenarios] = useState<Scenario[]>([]);
  const [recommendedScenario, setRecommendedScenario] = useState<Scenario | null>(null);

  // Saved Decisions History
  const [savedDecisions, setSavedDecisions] = useState<DecisionRecord[]>(() => {
    try {
      const item = localStorage.getItem(STORAGE_KEY_DECISIONS);
      return item ? JSON.parse(item) : [];
    } catch {
      return [];
    }
  });
  const [isCurrentDecisionSaved, setIsCurrentDecisionSaved] = useState(false);

  // Modals
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showPriceModal, setShowPriceModal] = useState(false);
  const [inspectedScenario, setInspectedScenario] = useState<Scenario | null>(null);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_LANG, lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_ROLE, role);
  }, [role]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DECISIONS, JSON.stringify(savedDecisions));
    } catch (e) {
      console.error('Failed to save decisions to localStorage', e);
    }
  }, [savedDecisions]);

  // Actions
  const handleSelectLanguage = (newLang: Language) => {
    setLang(newLang);
  };

  const handleStartFromWelcome = (chosenRole: UserRole) => {
    setRole(chosenRole);
    setScreen('home');
  };

  const handleStartNewDecision = () => {
    setIsCurrentDecisionSaved(false);
    setScreen('wizard');
  };

  const handleRunSimulation = (input: HarvestInput) => {
    setHarvestInput(input);
    const result = generateAllScenarios(input);
    setSimulationScenarios(result.scenarios);
    setRecommendedScenario(result.recommendedScenario);
    setIsCurrentDecisionSaved(false);
    setScreen('dashboard');
  };

  // Demo Mode: Load predefined tomato hackathon scenario
  const handleLoadDemoScenario = () => {
    const demoInput: HarvestInput = {
      cropId: 'tomato',
      quantity: 1000,
      unit: 'kg',
      condition: 'good',
      harvestDate: new Date().toISOString().split('T')[0],
      storageOption: 'room',
      storageDays: 3,
      selectedMarketIds: ['market_a', 'market_b', 'market_c'],
      transportOption: 'tempo',
    };
    setHarvestInput(demoInput);
    const result = generateAllScenarios(demoInput);
    setSimulationScenarios(result.scenarios);
    setRecommendedScenario(result.recommendedScenario);
    setIsCurrentDecisionSaved(false);
    setScreen('dashboard');
  };

  const handleSaveCurrentDecision = () => {
    if (!recommendedScenario) return;

    const newRecord: DecisionRecord = {
      id: 'rec_' + Date.now(),
      createdAt: new Date().toISOString(),
      input: harvestInput,
      recommendedScenarioId: recommendedScenario.id,
      scenarios: simulationScenarios,
    };

    setSavedDecisions(prev => [newRecord, ...prev]);
    setIsCurrentDecisionSaved(true);
  };

  const handleUseDecisionAgain = (record: DecisionRecord) => {
    setHarvestInput(record.input);
    setShowHistoryModal(false);
    handleRunSimulation(record.input);
  };

  const handleDeleteDecision = (recordId: string) => {
    setSavedDecisions(prev => prev.filter(d => d.id !== recordId));
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col font-sans selection:bg-emerald-200">
      {/* Persistent Header */}
      <Header
        lang={lang}
        onToggleLang={() => setLang(lang === 'en' ? 'hi' : 'en')}
        userRole={role}
        onToggleUserRole={() => setRole(role === 'farmer' ? 'extension_worker' : 'farmer')}
        onLoadDemo={handleLoadDemoScenario}
        onGoHome={() => setScreen('home')}
        onOpenPrices={() => setShowPriceModal(true)}
        onOpenHistory={() => setShowHistoryModal(true)}
        canGoBack={screen !== 'welcome' && screen !== 'home'}
        onGoBack={() => {
          if (screen === 'dashboard') setScreen('wizard');
          else if (screen === 'wizard') setScreen('home');
        }}
        savedDecisionsCount={savedDecisions.length}
      />

      {/* Main Container */}
      <main className="flex-1 pb-16">
        {screen === 'welcome' && (
          <WelcomeScreen
            lang={lang}
            onSelectLanguage={handleSelectLanguage}
            onStartDecision={handleStartFromWelcome}
            onLoadDemo={handleLoadDemoScenario}
          />
        )}

        {screen === 'home' && (
          <HomeScreen
            lastDecision={savedDecisions[0]}
            onNewDecision={handleStartNewDecision}
            onViewPrevious={() => setShowHistoryModal(true)}
            onOpenMandiPrices={() => setShowPriceModal(true)}
            onLoadDemo={handleLoadDemoScenario}
            lang={lang}
          />
        )}

        {screen === 'wizard' && (
          <HarvestDecisionWizard
            initialInput={harvestInput}
            lang={lang}
            onSimulate={handleRunSimulation}
            onCancel={() => setScreen('home')}
          />
        )}

        {screen === 'dashboard' && recommendedScenario && (
          <DecisionDashboard
            scenarios={simulationScenarios}
            recommendedScenario={recommendedScenario}
            input={harvestInput}
            lang={lang}
            onBackToWizard={() => setScreen('wizard')}
            onSaveDecision={handleSaveCurrentDecision}
            isSaved={isCurrentDecisionSaved}
            onSelectScenarioDetails={sc => setInspectedScenario(sc)}
          />
        )}
      </main>

      {/* Modals */}
      {showHistoryModal && (
        <PreviousDecisionsModal
          records={savedDecisions}
          lang={lang}
          onClose={() => setShowHistoryModal(false)}
          onUseAgain={handleUseDecisionAgain}
          onDeleteRecord={handleDeleteDecision}
        />
      )}

      {showPriceModal && (
        <MarketPriceModal
          initialCropId={harvestInput.cropId}
          lang={lang}
          onClose={() => setShowPriceModal(false)}
        />
      )}

      {inspectedScenario && recommendedScenario && (
        <ScenarioDetailsModal
          scenario={inspectedScenario}
          isRecommended={inspectedScenario.id === recommendedScenario.id}
          lang={lang}
          onClose={() => setInspectedScenario(null)}
          onSelectAction={() => {
            setInspectedScenario(null);
            // Switch to action tab on dashboard
            const actionBtn = document.getElementById('tab-action-btn');
            if (actionBtn) actionBtn.click();
          }}
        />
      )}
    </div>
  );
}
