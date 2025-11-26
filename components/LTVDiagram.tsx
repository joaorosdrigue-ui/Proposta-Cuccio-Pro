import React from 'react';
import { ShoppingBag, Clock, MessageCircle, DollarSign, RotateCcw } from 'lucide-react';

export const LTVDiagram: React.FC = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 animate-fade-in">
    <div className="text-center mb-10">
      <h3 className="text-xl font-bold text-slate-800">Ciclo do Dinheiro Recuperado</h3>
      <p className="text-slate-500 text-sm mt-1">Transformando vendas únicas em receita recorrente.</p>
    </div>

    <div className="flex flex-col md:flex-row items-center justify-center gap-4 relative max-w-5xl mx-auto">
      
      {/* Passo 1 */}
      <div className="w-48 flex flex-col items-center z-10">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-3 border-4 border-white shadow-lg">
          <ShoppingBag size={32} />
        </div>
        <h4 className="font-bold text-slate-700">Compra Realizada</h4>
        <p className="text-xs text-slate-500 text-center">O cliente compra o Kit/Gel inicial</p>
      </div>

      {/* Seta 1 */}
      <div className="h-12 w-1 md:w-16 md:h-1 bg-slate-300 md:flex-1 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-xs font-bold text-slate-400 whitespace-nowrap">
          Espera Inteligente
        </div>
      </div>

      {/* Passo 2 */}
      <div className="w-48 flex flex-col items-center z-10">
        <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-3 border-4 border-white shadow-lg relative">
          <Clock size={32} />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">25 dias</span>
        </div>
        <h4 className="font-bold text-slate-700">Gatilho de Tempo</h4>
        <p className="text-xs text-slate-500 text-center">Previsão de fim do produto</p>
      </div>

      {/* Seta 2 */}
      <div className="h-12 w-1 md:w-16 md:h-1 bg-slate-300 md:flex-1"></div>

      {/* Passo 3 */}
      <div className="w-48 flex flex-col items-center z-10">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-3 border-4 border-white shadow-lg">
          <MessageCircle size={32} />
        </div>
        <h4 className="font-bold text-slate-700">Abordagem Bot</h4>
        <p className="text-xs text-slate-500 text-center">"Seu gel acabou? Tenho uma oferta."</p>
      </div>

      {/* Seta 3 */}
      <div className="h-12 w-1 md:w-16 md:h-1 bg-slate-300 md:flex-1"></div>

      {/* Passo 4 */}
      <div className="w-48 flex flex-col items-center z-10">
        <div className="w-20 h-20 bg-emerald-500 text-white rounded-full flex items-center justify-center mb-3 border-4 border-emerald-200 shadow-xl ring-4 ring-emerald-50">
          <DollarSign size={36} />
        </div>
        <h4 className="font-bold text-emerald-700">Nova Compra</h4>
        <p className="text-xs text-slate-500 text-center">Receita sem custo de aquisição</p>
      </div>

    </div>

    {/* Loop Back */}
    <div className="mt-8 flex items-center justify-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 mx-auto max-w-lg">
      <RotateCcw className="text-blue-500" />
      <p className="text-sm text-slate-600">
        <span className="font-bold text-red-500 line-through mr-2">Hoje: Processo Inexiste</span>
        <span className="font-bold text-green-600">Com Arsenal: Roda 24/7 automático</span>
      </p>
    </div>
  </div>
);