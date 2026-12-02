import React, { useState } from 'react';
import { Project, BuildingElement, EnvironmentElement, WorkStep } from './types';
import { defaultWorkSteps } from './data';
import { CurrencyProvider, useCurrency, currencies } from './context/CurrencyContext';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { BuildingEditor } from './components/BuildingEditor';
import { EnvironmentManager } from './components/EnvironmentManager';
import { WorkPlanner } from './components/WorkPlanner';
import { CostEstimator } from './components/CostEstimator';

type Tab = 'dashboard' | 'editor' | 'environment' | 'planner' | 'costs';

const initialProject: Project = {
  name: 'Ma Maison de Rêve',
  description: 'Un projet de construction moderne et accessible',
  buildingElements: [],
  environmentElements: [],
  workSteps: defaultWorkSteps,
  totalArea: 0,
  createdAt: new Date().toISOString(),
};

// Currency Selector Component
const CurrencySelector: React.FC = () => {
  const { currency, setCurrency } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 border rounded-lg text-sm font-medium transition-colors"
        title="Changer la devise"
      >
        <span>{currency.flag}</span>
        <span className="hidden sm:inline">{currency.symbol}</span>
        <span className="text-xs text-gray-400">▾</span>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-1 bg-white border rounded-xl shadow-xl z-50 py-1 min-w-[200px]">
            <div className="px-3 py-2 border-b">
              <p className="text-xs font-medium text-gray-500">💱 Choisir une devise</p>
            </div>
            {currencies.map((cur) => (
              <button
                key={cur.code}
                onClick={() => { setCurrency(cur); setIsOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-indigo-50 transition-colors ${
                  currency.code === cur.code ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
                }`}
              >
                <span className="text-lg">{cur.flag}</span>
                <div className="text-left">
                  <div>{cur.label}</div>
                  <div className="text-xs text-gray-400">{cur.code} ({cur.symbol})</div>
                </div>
                {currency.code === cur.code && (
                  <span className="ml-auto text-indigo-600">✓</span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// Main App Content (inside CurrencyProvider)
const AppContent: React.FC = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [project, setProject] = useState<Project>(initialProject);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (showLanding) {
    return <LandingPage onStart={() => setShowLanding(false)} />;
  }

  const updateBuildingElements = (elements: BuildingElement[]) => {
    setProject(prev => ({ ...prev, buildingElements: elements }));
  };

  const updateEnvironmentElements = (elements: EnvironmentElement[]) => {
    setProject(prev => ({ ...prev, environmentElements: elements }));
  };

  const updateWorkSteps = (steps: WorkStep[]) => {
    setProject(prev => ({ ...prev, workSteps: steps }));
  };

  const tabs: { id: Tab; label: string; icon: string; shortLabel: string }[] = [
    { id: 'dashboard', label: 'Tableau de bord', icon: '🏠', shortLabel: 'Accueil' },
    { id: 'editor', label: 'Éditeur de bâtiment', icon: '✏️', shortLabel: 'Bâtiment' },
    { id: 'environment', label: 'Environnement', icon: '🌳', shortLabel: 'Terrain' },
    { id: 'planner', label: 'Plan de travaux', icon: '📋', shortLabel: 'Travaux' },
    { id: 'costs', label: 'Estimation coûts', icon: '💰', shortLabel: 'Coûts' },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Top Navigation */}
      <header className="bg-white border-b shadow-sm z-20">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              ☰
            </button>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏗️</span>
              <div>
                <h1 className="text-lg font-bold text-gray-800 leading-tight">ArchiBuilder</h1>
                <p className="text-xs text-gray-400 hidden sm:block">Architecture pour tous</p>
              </div>
            </div>
          </div>

          {/* Project Name Edit */}
          <div className="hidden md:flex items-center gap-2">
            <input
              type="text"
              value={project.name}
              onChange={(e) => setProject(prev => ({ ...prev, name: e.target.value }))}
              className="px-3 py-1.5 border rounded-lg text-sm font-medium focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 outline-none"
              placeholder="Nom du projet"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 hidden lg:inline">
              {project.buildingElements.length} éléments • {project.workSteps.filter(s => s.status === 'completed').length}/{project.workSteps.length} étapes
            </span>
            {/* Currency Selector */}
            <CurrencySelector />
            <button
              onClick={() => setShowLanding(true)}
              className="px-3 py-1.5 text-xs bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors font-medium"
              title="Voir l'aperçu"
            >
              👁️ Aperçu
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex overflow-x-auto px-4 gap-1 pb-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              }`}
            >
              <span>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {activeTab === 'dashboard' && (
          <Dashboard project={project} onNavigate={(tab) => setActiveTab(tab as Tab)} />
        )}
        {activeTab === 'editor' && (
          <BuildingEditor
            elements={project.buildingElements}
            onUpdate={updateBuildingElements}
          />
        )}
        {activeTab === 'environment' && (
          <EnvironmentManager
            elements={project.environmentElements}
            onUpdate={updateEnvironmentElements}
          />
        )}
        {activeTab === 'planner' && (
          <WorkPlanner
            steps={project.workSteps}
            onUpdate={updateWorkSteps}
          />
        )}
        {activeTab === 'costs' && (
          <CostEstimator
            buildingElements={project.buildingElements}
            workSteps={project.workSteps}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t px-4 py-2 text-center">
        <p className="text-xs text-gray-400">
          🏗️ ArchiBuilder — Créez, planifiez et estimez vos projets architecturaux facilement
        </p>
      </footer>
    </div>
  );
};

// Root App with CurrencyProvider
function App() {
  return (
    <CurrencyProvider>
      <AppContent />
    </CurrencyProvider>
  );
}

export default App;
