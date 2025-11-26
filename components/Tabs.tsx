import React from 'react';
import { LayoutDashboard, Calendar, TrendingUp } from 'lucide-react';
import { TabType } from '../types';

interface TabsProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => (
  <div className="flex flex-wrap justify-center gap-2 mb-8 bg-slate-100 p-2 rounded-xl animate-fade-in">
    <button
      onClick={() => setActiveTab('triagem')}
      className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
        activeTab === 'triagem' 
          ? 'bg-blue-600 text-white shadow-lg scale-105' 
          : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-blue-600'
      }`}
    >
      <LayoutDashboard size={20} />
      <span>1. Fluxograma de Triagem</span>
    </button>
    <button
      onClick={() => setActiveTab('cronograma')}
      className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
        activeTab === 'cronograma' 
          ? 'bg-purple-600 text-white shadow-lg scale-105' 
          : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-purple-600'
      }`}
    >
      <Calendar size={20} />
      <span>2. Cronograma (3 Meses)</span>
    </button>
    <button
      onClick={() => setActiveTab('ltv')}
      className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
        activeTab === 'ltv' 
          ? 'bg-emerald-600 text-white shadow-lg scale-105' 
          : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-emerald-600'
      }`}
    >
      <TrendingUp size={20} />
      <span>3. Ciclo de LTV (Recuperação)</span>
    </button>
  </div>
);