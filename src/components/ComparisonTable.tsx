import React from 'react';
import { Check, X, Shield, Clock, AlertOctagon, HelpCircle } from 'lucide-react';

export default function ComparisonTable() {
  const rows = [
    {
      feature: 'Tiempo de procesamiento',
      manual: 'Días o semanas',
      manualWarning: true,
      zeroblanqueo: 'Minutos',
      zbSuccess: true,
      desc: 'El cálculo manual exige rastrear precios históricos en bases externas.'
    },
    {
      feature: 'Margen de error',
      manual: 'Muy alto',
      manualWarning: true,
      zeroblanqueo: 'Mínimo (Automatizado)',
      zbSuccess: true,
      desc: 'Las fórmulas de Excel calculan erróneamente el costo base en operaciones complejas.'
    },
    {
      feature: 'Trazabilidad DIAN',
      manual: 'Fragmentada',
      manualWarning: true,
      zeroblanqueo: 'Completa y Respaldada',
      zbSuccess: true,
      desc: 'Zeroblanqueo genera reportes descargables idóneos para auditorías.'
    },
    {
      feature: 'Costos de Auditoría',
      manual: 'Elevados por desorden',
      manualWarning: true,
      zeroblanqueo: 'Reducidos al 100%',
      zbSuccess: true,
      desc: 'La claridad pre-calculada evita cobros de contadores por re-diseñar bitácoras.'
    }
  ];

  return (
    <div className="w-full max-w-full overflow-hidden rounded-2xl border-2 border-[#2b2302] bg-white/40 backdrop-blur-md shadow-lg font-sans">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#1c1501] text-[#fdeb87] text-xs font-mono tracking-wider border-b border-[#2b2302]">
              <th className="p-4 font-semibold uppercase">Característica</th>
              <th className="p-4 font-semibold uppercase">Gestión Manual (Excel)</th>
              <th className="p-4 font-semibold uppercase">Zeroblanqueo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2b2302]/10 text-xs md:text-sm">
            {rows.map((row) => (
              <tr key={row.feature} className="hover:bg-amber-100/30 transition-colors">
                {/* Feature Column */}
                <td className="p-4 font-bold text-[#211b02]">
                  <div>{row.feature}</div>
                  <div className="text-[10px] text-neutral-600 font-normal mt-0.5 max-w-xs leading-relaxed">
                    {row.desc}
                  </div>
                </td>

                {/* Manual Column */}
                <td className="p-4 align-middle">
                  <div className="flex items-center gap-2 text-rose-850 font-semibold text-rose-900">
                    <AlertOctagon className="w-4 h-4 shrink-0 text-rose-750" />
                    <span>{row.manual}</span>
                  </div>
                </td>

                {/* Zeroblanqueo Column */}
                <td className="p-4 align-middle bg-[#f5dc11]/20">
                  <div className="flex items-center gap-2 font-extrabold text-[#222]">
                    <div className="bg-emerald-500 text-white rounded-full p-0.5 shrink-0 shadow-sm border border-emerald-600">
                      <Check className="w-3.5 h-3.5 stroke-[3px]" />
                    </div>
                    <span>{row.zeroblanqueo}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-[#211b02] px-4 py-3 text-center text-[10px] md:text-xs text-amber-200 border-t border-[#2b2302] font-mono tracking-wide">
        💡 CONSEJO CLAVE: La DIAN asume mala fe cuando el margen de error supera el 1%. La automatización no es opcional.
      </div>
    </div>
  );
}
