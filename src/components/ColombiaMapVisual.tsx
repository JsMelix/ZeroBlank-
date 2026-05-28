import React, { useState, useEffect } from 'react';
import { Target, Globe, Shield, Radio, Sparkles } from 'lucide-react';

export default function ColombiaMapVisual() {
  const [activeCity, setActiveCity] = useState(0);
  const cities = [
    { name: 'Bogotá', coord: { x: '48%', y: '60%' }, activity: '1.2M Transacciones / Mes', vol: 'USD $12.4M' },
    { name: 'Medellín', coord: { x: '35%', y: '48%' }, activity: '850K Transacciones / Mes', vol: 'USD $8.1M' },
    { name: 'Cali', coord: { x: '28%', y: '68%' }, activity: '620K Transacciones / Mes', vol: 'USD $5.9M' },
    { name: 'Barranquilla', coord: { x: '36%', y: '16%' }, activity: '450K Transacciones / Mes', vol: 'USD $4.2M' },
    { name: 'Bucaramanga', coord: { x: '52%', y: '42%' }, activity: '310K Transacciones / Mes', vol: 'USD $2.8M' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCity(prev => (prev + 1) % cities.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-full bg-[#201b04]/95 text-[#fdeb87] rounded-2xl p-5 border-4 border-[#2b2302] flex flex-col justify-between shadow-2xl relative overflow-hidden font-sans">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Title block */}
      <div className="flex items-center justify-between border-b border-[#3b3202] pb-3 z-10">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: '12s' }} />
          <span className="font-display font-bold text-sm tracking-wider uppercase text-amber-300">Hub Colombia - Actividad Cripto</span>
        </div>
        <div className="flex items-center gap-1 bg-[#362e08] px-2.5 py-0.5 rounded-full text-[10px] text-amber-200">
          <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          Monitoreo en Vivo
        </div>
      </div>

      {/* Main interactive area */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center flex-1 my-4 z-10">
        
        {/* Left Side: Map graphic */}
        <div className="md:col-span-3 flex justify-center items-center relative min-h-[220px]">
          {/* Mock Map Vector container representing Colombia */}
          <div className="relative w-[180px] h-[220px]">
            {/* Conceptual outline of Colombia */}
            <svg viewBox="0 0 100 120" className="w-full h-full text-amber-950/40 fill-current stroke-amber-800/20 stroke-2">
              <path d="M 40 10 L 52 14 L 55 25 L 68 28 L 65 35 L 75 42 L 72 55 L 78 68 L 74 85 L 63 92 L 58 112 L 48 115 L 42 105 L 45 90 L 32 82 L 24 88 L 18 78 L 22 65 L 14 58 L 26 48 L 32 30 L 30 18 Z" />
            </svg>

            {/* City Pins */}
            {cities.map((city, index) => {
              const isActive = index === activeCity;
              return (
                <button
                  key={city.name}
                  onClick={() => setActiveCity(index)}
                  className="absolute group -translate-x-1/2 -translate-y-1/2 transition-all duration-300 pointer-events-auto"
                  style={{ left: city.coord.x, top: city.coord.y }}
                >
                  {/* Glowing signal rings */}
                  {isActive && (
                    <>
                      <div className="absolute -inset-2.5 bg-yellow-400/30 rounded-full animate-ping pointer-events-none" />
                      <div className="absolute -inset-4 bg-yellow-400/10 rounded-full animate-pulse pointer-events-none" />
                    </>
                  )}
                  {/* Core Pin Dot */}
                  <div className={`w-3.5 h-3.5 rounded-full border-2 border-[#1c1501] shadow-md transition-all duration-300 flex items-center justify-center ${
                    isActive ? 'bg-yellow-300 scale-125' : 'bg-amber-800 group-hover:bg-amber-600'
                  }`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1c1501]" />
                  </div>
                  {/* Tooltip trigger */}
                  <span className={`absolute left-5 top-1/2 -translate-y-1/2 bg-[#1c1501] text-xs font-semibold px-2 py-0.5 rounded shadow-lg border border-amber-800/30 whitespace-nowrap z-20 transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}>
                    {city.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Active statistics panel */}
        <div className="md:col-span-2 space-y-3">
          <div className="bg-[#2c2409] p-3.5 rounded-xl border border-amber-900/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-1 bg-yellow-400/5 rounded-bl-lg font-mono text-[9px] text-amber-400">
              #{activeCity + 1} REGION
            </div>
            
            <div className="text-[10px] text-amber-400 uppercase tracking-widest font-mono font-bold">Foco de Reporte</div>
            <div className="text-lg font-display font-extrabold text-white mt-0.5">
              {cities[activeCity].name}
            </div>

            <div className="mt-3.5 space-y-2 text-xs">
              <div>
                <span className="text-amber-300/60 block text-[10px]">Tasa de Adopción</span>
                <span className="text-[#fdeb87] font-semibold font-mono">{cities[activeCity].activity}</span>
              </div>
              <div className="pt-1 border-t border-amber-900/30">
                <span className="text-amber-300/60 block text-[10px]">Volumen Reportable Estimado</span>
                <span className="text-emerald-400 font-bold font-mono">{cities[activeCity].vol}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#181504] p-3 rounded-xl border border-amber-950/40 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5 text-[11px] text-amber-200">
              <Sparkles className="w-4 h-4 text-yellow-300 shrink-0" />
              Sincronización Fiscal Nacional Instántanea
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
