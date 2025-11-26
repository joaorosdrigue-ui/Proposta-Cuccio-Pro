import React from 'react';
import { CheckCircle } from 'lucide-react';

export const Timeline: React.FC = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 animate-fade-in">
    <div className="text-center mb-10">
      <h3 className="text-xl font-bold text-slate-800">Linha do Tempo de Implementação</h3>
      <p className="text-slate-500 text-sm mt-1">Cronograma acelerado para resultados rápidos.</p>
    </div>

    <div className="relative">
      {/* Linha de fundo (Desktop) */}
      <div className="hidden md:block absolute top-1/2 left-0 w-full h-2 bg-slate-100 -translate-y-1/2 rounded-full z-0"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        
        {/* Mês 1 */}
        <div className="bg-white p-6 rounded-xl border-2 border-slate-100 shadow-lg flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 shadow-blue-200 shadow-xl">1</div>
          <h4 className="text-lg font-bold text-blue-700 mb-2">Mês 1: Setup & Alívio</h4>
          <ul className="text-sm text-slate-600 space-y-2 w-full text-left bg-blue-50 p-4 rounded-lg">
            <li className="flex items-start gap-2">
              <CheckCircle size={16} className="text-blue-600 mt-0.5 shrink-0" />
              <span>Configuração da Triagem Automática</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={16} className="text-blue-600 mt-0.5 shrink-0" />
              <span>Filtro de curiosos (poupa tempo)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={16} className="text-blue-600 mt-0.5 shrink-0" />
              <span>Organização dos contatos</span>
            </li>
          </ul>
        </div>

        {/* Mês 2 */}
        <div className="bg-white p-6 rounded-xl border-2 border-slate-100 shadow-lg flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 shadow-purple-200 shadow-xl">2</div>
          <h4 className="text-lg font-bold text-purple-700 mb-2">Mês 2: Automação & LTV</h4>
          <ul className="text-sm text-slate-600 space-y-2 w-full text-left bg-purple-50 p-4 rounded-lg">
            <li className="flex items-start gap-2">
              <CheckCircle size={16} className="text-purple-600 mt-0.5 shrink-0" />
              <span>Implementação do Pós-Venda</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={16} className="text-purple-600 mt-0.5 shrink-0" />
              <span>Reativação de "Leads Mortos"</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={16} className="text-purple-600 mt-0.5 shrink-0" />
              <span>Campanhas de Reposição</span>
            </li>
          </ul>
        </div>

        {/* Mês 3 */}
        <div className="bg-white p-6 rounded-xl border-2 border-slate-100 shadow-lg flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 shadow-emerald-200 shadow-xl">3</div>
          <h4 className="text-lg font-bold text-emerald-700 mb-2">Mês 3: Otimização</h4>
          <ul className="text-sm text-slate-600 space-y-2 w-full text-left bg-emerald-50 p-4 rounded-lg">
            <li className="flex items-start gap-2">
              <CheckCircle size={16} className="text-emerald-600 mt-0.5 shrink-0" />
              <span>Análise de dados e gargalos</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={16} className="text-emerald-600 mt-0.5 shrink-0" />
              <span>Refinamento dos scripts</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={16} className="text-emerald-600 mt-0.5 shrink-0" />
              <span>Entrega do processo validado</span>
            </li>
          </ul>
        </div>

      </div>
    </div>
  </div>
);