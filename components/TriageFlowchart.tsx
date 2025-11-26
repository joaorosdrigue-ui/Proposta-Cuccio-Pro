import React from 'react';
import { MessageCircle, ArrowDown, Zap, Truck, Store, Palette, MapPin, ShoppingBag } from 'lucide-react';

export const TriageFlowchart: React.FC = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 animate-fade-in">
    <div className="text-center mb-8">
      <h3 className="text-xl font-bold text-slate-800">O Fim do Caos: Triagem Automática</h3>
      <p className="text-slate-500 text-sm mt-1">Organização imediata do fluxo de entrada no Dia 1.</p>
    </div>

    <div className="flex flex-col items-center">
      {/* Topo */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-xl shadow-lg flex flex-col items-center w-64 mb-2 z-10 relative">
        <div className="flex gap-3 mb-1">
          <MessageCircle size={24} />
          <span className="font-bold text-lg">Lead Entra</span>
        </div>
        <div className="text-xs opacity-90">WhatsApp / Instagram</div>
      </div>

      <ArrowDown className="text-slate-300 mb-2" size={32} />

      {/* Bot Central */}
      <div className="bg-slate-800 text-white p-4 rounded-full shadow-xl w-48 h-48 flex flex-col justify-center items-center mb-8 border-4 border-slate-100 z-10 relative">
        <Zap size={32} className="text-yellow-400 mb-2" />
        <span className="font-bold text-center">Filtro Automático</span>
        <span className="text-xs text-slate-300 mt-1">"Qual seu perfil?"</span>
      </div>

      {/* Linhas Conectoras */}
      <div className="relative w-full max-w-5xl h-8 mb-4 hidden md:block">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[85%] h-8 border-t-2 border-l-2 border-r-2 border-slate-300 rounded-t-3xl"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-slate-300 -mt-4"></div>
        {/* Linhas verticais para cada caixa */}
        <div className="absolute bottom-0 left-[7.5%] w-0.5 h-full bg-slate-300"></div>
        <div className="absolute bottom-0 left-[28.5%] w-0.5 h-full bg-slate-300"></div>
        <div className="absolute bottom-0 left-1/2 w-0.5 h-full bg-slate-300"></div>
        <div className="absolute bottom-0 right-[28.5%] w-0.5 h-full bg-slate-300"></div>
        <div className="absolute bottom-0 right-[7.5%] w-0.5 h-full bg-slate-300"></div>
      </div>

      {/* Saídas */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 w-full max-w-6xl">
        
        {/* Distribuidor */}
        <div className="bg-blue-50 border-t-4 border-blue-600 p-4 rounded-lg shadow-md flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform">
          <Truck className="text-blue-600 mb-2" size={28} />
          <h4 className="font-bold text-slate-800 mb-1">Distribuidor</h4>
          <p className="text-xs text-slate-600 bg-blue-100 px-2 py-1 rounded-full">Solicita CNPJ</p>
        </div>

        {/* Lojista */}
        <div className="bg-indigo-50 border-t-4 border-indigo-600 p-4 rounded-lg shadow-md flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform">
          <Store className="text-indigo-600 mb-2" size={28} />
          <h4 className="font-bold text-slate-800 mb-1">Lojista</h4>
          <p className="text-xs text-slate-600 bg-indigo-100 px-2 py-1 rounded-full">Solicita CNPJ</p>
        </div>

        {/* Nail Designer */}
        <div className="bg-pink-50 border-t-4 border-pink-500 p-4 rounded-lg shadow-md flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform scale-105 border-2 border-pink-200">
          <Palette className="text-pink-600 mb-2" size={28} />
          <h4 className="font-bold text-slate-800 mb-1">Nail Designer</h4>
          <p className="text-xs text-slate-600 bg-pink-100 px-2 py-1 rounded-full font-bold">Oferta Starter Kit</p>
        </div>

        {/* PEC */}
        <div className="bg-orange-50 border-t-4 border-orange-500 p-4 rounded-lg shadow-md flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform">
          <MapPin className="text-orange-600 mb-2" size={28} />
          <h4 className="font-bold text-slate-800 mb-1">PEC</h4>
          <p className="text-xs text-slate-600 bg-orange-100 px-2 py-1 rounded-full">Direcionamento</p>
        </div>

        {/* Consumidor */}
        <div className="bg-slate-50 border-t-4 border-slate-500 p-4 rounded-lg shadow-md flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform">
          <ShoppingBag className="text-slate-600 mb-2" size={28} />
          <h4 className="font-bold text-slate-800 mb-1">Consumidor</h4>
          <p className="text-xs text-slate-600 bg-slate-200 px-2 py-1 rounded-full">Autoatendimento</p>
        </div>

      </div>
    </div>
  </div>
);