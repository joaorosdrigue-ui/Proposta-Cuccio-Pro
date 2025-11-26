import React, { useState } from 'react';
import { Tabs } from './components/Tabs';
import { TriageFlowchart } from './components/TriageFlowchart';
import { Timeline } from './components/Timeline';
import { LTVDiagram } from './components/LTVDiagram';
import { TabType } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('triagem');

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 text-center animate-fade-in">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Projeto <span className="text-blue-600">Triagem & Retenção</span>
          </h1>
          <p className="text-slate-500">Visualização Estratégica da Solução</p>
        </header>

        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="transition-all duration-300 ease-in-out">
          {activeTab === 'triagem' && <TriageFlowchart />}
          {activeTab === 'cronograma' && <Timeline />}
          {activeTab === 'ltv' && <LTVDiagram />}
        </main>

        <footer className="mt-12 text-center text-slate-400 text-sm animate-fade-in">
          Gerado por OpenDoor Comunicação para Cuccio Pro Brasil. © 2024
        </footer>
      </div>
    </div>
  );
}