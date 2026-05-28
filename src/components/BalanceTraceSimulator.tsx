import React, { useState } from 'react';
import { 
  ArrowRight, 
  Coins, 
  TrendingUp, 
  TrendingDown, 
  Shuffle, 
  Wallet, 
  FileText, 
  Info, 
  Play, 
  RotateCcw,
  CheckCircle,
  HelpCircle,
  AlertCircle
} from 'lucide-react';

interface TraceStep {
  label: string;
  action: string;
  assetBefore: string;
  amountBefore: number;
  valueCopBefore: number;
  assetAfter: string;
  amountAfter: number;
  valueCopAfter: number;
  feeCop: number;
  type: 'start' | 'swap' | 'transfer' | 'appreciation' | 'end';
  details: string;
}

const TRACE_SCENARIOS = [
  {
    title: "Caso A: Arbitraje y Swap de Estables (Ruta USD/vCOP)",
    startingUsdValue: 1000,
    steps: [
      {
        label: "Saldo de Inicio",
        action: "Fondeo inicial desde Cuenta Bancaria Colombiana",
        assetBefore: "COP (Fiat)",
        amountBefore: 3900000,
        valueCopBefore: 3900000,
        assetAfter: "USDC (Stellar)",
        amountAfter: 1000,
        valueCopAfter: 3900000,
        feeCop: 15000, // Fee de carga nacional
        type: "start",
        details: "Fondeo inicial de $3.900.000 COP cambiado a USDC. Costo administrativo de pasarela: $15.000 COP."
      },
      {
        label: "Transición 1: Swap Multi-Asset",
        action: "Intercambio en Stellar DEX por revalorización táctica",
        assetBefore: "USDC (Stellar)",
        amountBefore: 1000,
        valueCopBefore: 3900000,
        assetAfter: "XLM (Stellar)",
        amountAfter: 8333.3,
        valueCopAfter: 4120000,
        feeCop: 8000, // Swap spread y fee red
        type: "swap",
        details: "Operación de swap interna. El token XLM se valoriza de inmediato subiendo el portafolio en COP, pero pagando $8.000 COP en comisión de red/spread."
      },
      {
        label: "Transición 2: Transferencia Externa",
        action: "Envío a wallet fría de custodia para asegurar fondos",
        assetBefore: "XLM (Stellar)",
        amountBefore: 8333.3,
        valueCopBefore: 4120000,
        assetAfter: "XLM (Cold Wallet)",
        amountAfter: 8330.1, // restando fee mínimo
        valueCopAfter: 4350000, // El mercado subió
        feeCop: 12000, // Costo de retiro de app y comisión de gas
        type: "transfer",
        details: "Transferencia externa a wallet fría. Fluctuación positiva del mercado incrementa el saldo a $4.350.000 COP. Costo de retiro de la app: $12.000 COP."
      },
      {
        label: "Transición 3: Liquidación Final",
        action: "Regreso a rampa fiat mediante Peso Digital local",
        assetBefore: "XLM (Cold Wallet)",
        amountBefore: 8330.1,
        valueCopBefore: 4350000,
        assetAfter: "vCOP (Estable local)",
        amountAfter: 4420000,
        valueCopAfter: 4420000,
        feeCop: 22000, // Costo pasarela out
        type: "end",
        details: "Conversión definitiva a vCOP estables para retiro final. Costo administrativo de retiro de app de rampa: $22.000 COP."
      }
    ] as TraceStep[]
  },
  {
    title: "Caso B: Inversión Corto Plazo con Pérdida por Comisión",
    startingUsdValue: 500,
    steps: [
      {
        label: "Saldo de Inicio",
        action: "Inyección de capital inicial fiat",
        assetBefore: "COP (Fiat)",
        amountBefore: 2000000,
        valueCopBefore: 2000000,
        assetAfter: "USDC (Stellar)",
        amountAfter: 500,
        valueCopAfter: 2000000,
        feeCop: 8000,
        type: "start",
        details: "Fondeo inicial de $2.000.000 COP para adquirir 500 USDC."
      },
      {
        label: "Transición 1: Swap Altcoin",
        action: "Intercambio en pool de liquidez con alta volatilidad",
        assetBefore: "USDC (Stellar)",
        amountBefore: 500,
        valueCopBefore: 2000000,
        assetAfter: "Token_Riesgo",
        amountAfter: 1250,
        valueCopAfter: 1850000, // El precio cayó
        feeCop: 25000, // Gran spread de pool
        type: "swap",
        details: "Movimiento de portafolio con caída de precio de mercado y alto costo de swap en Pool ($25.000 COP)."
      },
      {
        label: "Transición 2: Retorno de Seguridad",
        action: "Swap de pánico a moneda estable vCOP",
        assetBefore: "Token_Riesgo",
        amountBefore: 1250,
        valueCopBefore: 1850000,
        assetAfter: "vCOP",
        amountAfter: 1720000,
        valueCopAfter: 1720000,
        feeCop: 14000,
        type: "end",
        details: "Conversión de salvamento a estable vCOP sufriendo pérdidas operativas y costos adicionales de procesamiento de la app ($14.000 COP)."
      }
    ] as TraceStep[]
  }
];

export default function BalanceTraceSimulator() {
  const [selectedCaseIdx, setSelectedCaseIdx] = useState(0);
  const [currentStepIdx, setCurrentStepIdx] = useState(-1); // -1: Not started
  const [showTaxReport, setShowTaxReport] = useState(false);

  const activeCase = TRACE_SCENARIOS[selectedCaseIdx];
  const totalSteps = activeCase.steps.length;

  const handleNextStep = () => {
    if (currentStepIdx < totalSteps - 1) {
      setCurrentStepIdx(prev => prev + 1);
    } else {
      setShowTaxReport(true);
    }
  };

  const handleReset = () => {
    setCurrentStepIdx(-1);
    setShowTaxReport(false);
  };

  // Calculations for report
  const startStep = activeCase.steps[0];
  const endStep = activeCase.steps[totalSteps - 1];

  const saldoInicialCop = startStep.valueCopBefore;
  const saldoFinalCop = endStep.valueCopAfter;

  // Accrued fees & costs
  const totalFeesCop = activeCase.steps.reduce((sum, step, idx) => {
    return sum + (idx <= currentStepIdx ? step.feeCop : 0);
  }, 0);

  // Profit/Loss calculation
  // Utilidad neta = Saldo final - Saldo inicial - Costos Totales
  const rawDifference = saldoFinalCop - saldoInicialCop;
  const netUtilityCop = rawDifference - totalFeesCop;

  return (
    <div id="balance-trace-module" className="bg-[#1b190f] border-4 border-[#2b2403] rounded-3xl p-5 text-amber-100 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-2 bg-[#f6dc12] text-[#1c1501] font-mono text-[9px] font-black rounded-bl-lg uppercase tracking-wider">
        Trace Engine de Saldos v2.5
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-3.5 border-b border-amber-950/40 gap-3 mb-4">
        <div>
          <h3 className="font-display font-black text-sm text-white uppercase tracking-wider flex items-center gap-2">
            <Coins className="w-4 h-4 text-[#f6dc12]" /> Trazador de Saldos en Transición (COP)
          </h3>
          <p className="text-[10px] text-amber-200/50 font-mono">
            Trazabilidad continua independiente de swaps, devaluación o comisiones administrativas de apps
          </p>
        </div>

        {/* Case selector button group */}
        <div className="flex gap-2 w-full md:w-auto">
          {TRACE_SCENARIOS.map((sc, scIdx) => (
            <button
              id={`select-trace-case-${scIdx}`}
              key={scIdx}
              onClick={() => { setSelectedCaseIdx(scIdx); handleReset(); }}
              className={`flex-1 md:flex-none text-[10px] font-mono px-3 py-1.5 rounded-lg border leading-tight transition-all ${
                selectedCaseIdx === scIdx
                  ? 'bg-[#f6dc12] border-[#f6dc12] text-[#1c1501] font-bold'
                  : 'bg-[#2b240a]/80 border-amber-900/40 text-amber-200/70 hover:bg-[#342c0d]'
              }`}
            >
              {scIdx === 0 ? "Arbitraje Positivo" : "Pérdidas & Spreads"}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Play control and vertical timeline display */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4 bg-[#231e08]/90 p-4 border border-amber-950/40 rounded-2xl">
          <div className="space-y-1">
            <h4 className="text-[11px] font-mono text-amber-400 font-bold uppercase">{activeCase.title}</h4>
            <p className="text-[11px] text-amber-100/70">
              Siga cada saldo de transición pulsando el botón para ver cómo Zeroblanqueo extrae, valoriza y registra costos ocultos (swap spreads, transfers y comisiones de pasarelas locales).
            </p>
          </div>

          {/* Timeline Nodes */}
          <div className="relative border-l-2 border-amber-900/40 ml-3.5 my-3 pl-5 space-y-3.5">
            {activeCase.steps.map((st, sIdx) => {
              const isPassed = sIdx <= currentStepIdx;
              const isCurrent = sIdx === currentStepIdx;

              return (
                <div key={sIdx} className={`relative transition-opacity duration-300 ${isPassed ? 'opacity-100' : 'opacity-30'}`}>
                  {/* Circle Indicator on the timeline line */}
                  <span className={`absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
                    isCurrent 
                      ? 'bg-[#f6dc12] border-[#f6dc12] animate-ping scale-110' 
                      : isPassed 
                        ? 'bg-emerald-500 border-emerald-500' 
                        : 'bg-[#1b190f] border-amber-900'
                  }`} />
                  
                  {/* Subtle actual dot to overlay on bounce */}
                  <span className={`absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full border-2 ${
                    isCurrent 
                      ? 'bg-[#f6dc12] border-[#1c1501]' 
                      : isPassed 
                        ? 'bg-emerald-500 border-white' 
                        : 'bg-[#1b190f] border-amber-900'
                  }`} />

                  {/* Step Content */}
                  <div className={`p-2.5 rounded-xl border transition-all ${
                    isCurrent 
                      ? 'bg-[#f6dc12]/10 border-[#f6dc12] text-white' 
                      : isPassed 
                        ? 'bg-[#1b190f]/70 border-amber-900/40 text-stone-300' 
                        : 'border-transparent text-stone-500'
                  }`}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
                        {st.label}
                      </span>
                      <span className="text-[9px] font-mono font-semibold bg-black/40 px-1.5 py-0.5 rounded border border-amber-950/30">
                        Fee: ${st.feeCop.toLocaleString()} COP
                      </span>
                    </div>
                    
                    <p className="text-[10px] text-stone-200 font-medium line-clamp-1 mb-1.5">{st.action}</p>

                    {/* Balance Transformation row */}
                    {isPassed && (
                      <div className="grid grid-cols-11 items-center gap-1.5 bg-black/30 p-1.5 rounded-lg border border-amber-950/30 text-[9.5px]">
                        <div className="col-span-5 text-stone-400 font-mono truncate text-right">
                          {st.amountBefore.toLocaleString()} {st.assetBefore.split(' ')[0]}
                          <span className="block text-[8px] opacity-75">(${st.valueCopBefore.toLocaleString()} COP)</span>
                        </div>
                        <div className="col-span-1 text-center text-[#f6dc12] flex justify-center">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                        <div className="col-span-5 text-[#f6dc12] font-mono truncate text-left font-semibold">
                          {st.amountAfter.toLocaleString()} {st.assetAfter.split(' ')[0]}
                          <span className="block text-[8px] text-stone-300 font-normal">(${st.valueCopAfter.toLocaleString()} COP)</span>
                        </div>
                      </div>
                    )}

                    {isCurrent && (
                      <p className="text-[9.5px] text-amber-200/90 leading-tight mt-1.5 font-sans bg-black/20 p-2 rounded border border-amber-950">
                        <Info className="w-3 h-3 inline mr-1 text-[#f6dc12]" />
                        {st.details}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Controls Bar */}
          <div className="flex gap-2.5 pt-2 border-t border-amber-950/40">
            <button
              id="reset-trace-btn"
              onClick={handleReset}
              className="px-3 py-2 rounded-xl bg-[#2b240a] hover:bg-[#342c0d] border border-amber-900/30 text-amber-100/80 text-[11px] font-mono font-bold flex items-center gap-1.5 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reiniciar
            </button>

            <button
              id="next-trace-step-btn"
              onClick={handleNextStep}
              className="flex-1 py-2 px-4 rounded-xl bg-[#f6dc12] hover:bg-[#d8c00d] text-[#1c1501] font-display font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-[3px_3px_0_#2b2302]"
            >
              <span>
                {currentStepIdx === -1 
                  ? "Iniciar Trazabilidad del Saldo X" 
                  : currentStepIdx === totalSteps - 1 
                    ? "Generar Informe Legal & DIAN" 
                    : "Continuar al Siguiente Saldo de Transición"}
              </span>
              <ArrowRight className="w-4 h-4 stroke-[2.5px]" />
            </button>
          </div>
        </div>

        {/* Right column: Dynamic Live Tax Report */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
          
          <div className="bg-[#0b0903] border-2 border-amber-950 rounded-2xl p-4 flex-1 flex flex-col">
            <div className="flex justify-between items-center pb-2.5 border-b border-amber-900/30 mb-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#f6dc12] flex items-center gap-1">
                <FileText className="w-3.5 h-3.5" /> Informe de Utilidad y Pérdidas
              </span>
              <span className={`text-[8.5px] px-1.5 py-0.5 rounded font-mono font-bold ${
                showTaxReport ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
              }`}>
                {showTaxReport ? "CERTIFICADO" : "EN CONSTRUCCIÓN"}
              </span>
            </div>

            {/* Simulated Live Computations panel */}
            <div className="flex-1 space-y-3 font-mono text-[10px]">
              
              {/* Balance Box */}
              <div className="grid grid-cols-2 gap-2 bg-[#1b190f] p-2.5 rounded-xl border border-amber-950">
                <div className="border-r border-amber-950/40 pr-2">
                  <span className="text-[8px] text-stone-400 block uppercase font-sans">Saldo de Inicio</span>
                  <span className="text-sm font-semibold text-white">
                    {currentStepIdx >= 0 ? `$${saldoInicialCop.toLocaleString()} COP` : "---"}
                  </span>
                  <span className="text-[8px] text-stone-500 block">
                    {currentStepIdx >= 0 ? `(${startStep.amountBefore} ${startStep.assetBefore.split(' ')[0]})` : ""}
                  </span>
                </div>
                <div className="pl-2">
                  <span className="text-[8px] text-stone-400 block uppercase font-sans font-bold text-[#f6dc12]">Saldo Final</span>
                  <span className="text-sm font-semibold text-[#f6dc12]">
                    {currentStepIdx === totalSteps - 1 ? `$${saldoFinalCop.toLocaleString()} COP` : "---"}
                  </span>
                  <span className="text-[8px] text-stone-400 block">
                    {currentStepIdx === totalSteps - 1 ? `(${endStep.amountAfter.toLocaleString()} ${endStep.assetAfter.split(' ')[0]})` : ""}
                  </span>
                </div>
              </div>

              {/* Deductions breakdown */}
              <div className="space-y-1.5 py-1 text-stone-300">
                <div className="flex justify-between">
                  <span className="text-stone-400">Diferencia bruta (Valorización):</span>
                  <span>
                    {currentStepIdx === totalSteps - 1 
                      ? `${rawDifference >= 0 ? '+' : ''}$${rawDifference.toLocaleString()} COP` 
                      : "---"}
                  </span>
                </div>

                <div className="flex justify-between items-center text-red-400">
                  <span className="flex items-center gap-1 text-stone-400">
                    (-) Costos & spreads de pasarela:
                    <span className="group relative cursor-pointer">
                      <HelpCircle className="w-2.5 h-2.5 text-stone-500" />
                      <span className="absolute hidden group-hover:block bg-stone-900 border border-amber-900 text-stone-200 text-[8px] p-1.5 rounded w-36 -left-16 bottom-4 leading-normal z-50 font-sans">
                        Suma todos los spreads de swaps y costos fijos de retiro detectados on-chain.
                      </span>
                    </span>
                  </span>
                  <span>{currentStepIdx >= 0 ? `-$${totalFeesCop.toLocaleString()} COP` : "---"}</span>
                </div>

                <div className="border-t border-amber-950/40 pt-2 flex justify-between font-bold items-center text-sm">
                  <span className="text-white">Utilidad Neta Declarable:</span>
                  <span className={netUtilityCop >= 0 ? "text-emerald-400" : "text-red-400"}>
                    {showTaxReport 
                      ? `${netUtilityCop >= 0 ? '+' : ''}$${netUtilityCop.toLocaleString()} COP` 
                      : "---"}
                  </span>
                </div>
              </div>

              {/* Anchor context explaining the consolidation */}
              <div className="bg-amber-950/15 border border-amber-900/30 rounded-xl p-3 text-[9px] leading-relaxed text-stone-300 space-y-2 font-sans">
                <div className="flex items-start gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Integración con Formulario 210 (DIAN)</span>
                    Este informe unifica y documenta toda la transición de tu dinero: desde que entra como COP hasta su salida. 
                    <span className="text-amber-100 font-semibold block mt-1">¿Cómo tributa legalmente?</span>
                    <ul className="list-disc pl-3.5 space-y-1 mt-1 text-stone-400">
                      <li><strong>Único Ingreso:</strong> Si es tu única actividad lucrativa (Renta no laboral, Cédula General).</li>
                      <li><strong>Suma Con Otras Rentas:</strong> Se agrega automáticamente a saldos de salarios, honorarios o actividades comerciales recurrentes consolidándose en la depuración oficial de la DIAN.</li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>

            {/* Certification Footer */}
            {showTaxReport && (
              <div className="mt-3 bg-emerald-500/10 border border-emerald-400/20 rounded-xl p-2.5 flex items-center gap-2 font-sans">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-[9px] leading-tight text-stone-300">
                  <span className="font-bold text-white block">Certificado Generado Satisfactoriamente</span>
                  El reporte de costos ocultos y rentabilidad se encuentra listo para anexar como hoja de soporte a la declaración de renta.
                </div>
              </div>
            )}

          </div>

          <div className="bg-[#1c1806] border border-amber-950 rounded-xl p-3 text-[9px] font-mono text-amber-200/50 leading-relaxed">
            <span className="text-stone-300 block font-semibold mb-1 uppercase font-sans">Soporte Técnico de Conversión:</span>
            Los swaps y transferencias a wallets de transición se analizan como un puente continuo para evitar doble tributación por apreciación fantasma de activos intermedios.
          </div>

        </div>

      </div>
    </div>
  );
}
