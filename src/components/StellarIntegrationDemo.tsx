import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Database, 
  ArrowRight, 
  CheckCircle, 
  Play, 
  RotateCcw, 
  Terminal, 
  FileCheck, 
  Server, 
  Network
} from 'lucide-react';

interface Scenario {
  id: string;
  title: string;
  description: string;
  stellarInput: string;
  amountUsd: number;
  amountCop: number;
  asset: string;
  txHash: string;
  sourceKey: string;
  destKey: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'remito',
    title: 'Remesa USDC (Pago SEP-24)',
    description: 'Tránsito internacional de fondos liquidado mediante anclas locales de la red Stellar.',
    asset: 'USDC (Stellar)',
    amountUsd: 820,
    amountCop: 3198000,
    txHash: 'a5c7f892d1947b1e9c8a7b6c5d4e3f2019ab7c6d5e4f3a2b1c0d9e8f7a6b5c4d',
    sourceKey: 'GC5R2L7WDJ2ALR7YI4NWJ27ZPLOM7GD7YSUW4P5XCPW6COV4OQEXCELL',
    destKey: 'GDNW6NYW5RLT6YI4NWJ27ZPLOM7GD7YSUW4CD7K6D5E4F3A2B1C0D9ESELL',
    stellarInput: `{
  "ledger": 59384920,
  "transaction": {
    "hash": "a5c7f892d...",
    "source_account": "GC5R2L...",
    "fee_charged": "100 stroops",
    "operation": {
      "type": "payment",
      "asset_code": "USDC",
      "asset_issuer": "GCCI42...",
      "amount": "820.0000000"
    }
  }
}`
  },
  {
    id: 'vcop',
    title: 'Pago P2P Peso Digital (vCOP)',
    description: 'Compraventa local instantánea utilizando un token anclado al Peso Colombiano en Stellar.',
    asset: 'vCOP (Stellar)',
    amountUsd: 512,
    amountCop: 2000000,
    txHash: 'e710293fa910928cd1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4',
    sourceKey: 'GBCX7Y2ALR7YI4NWJ27ZPLOM7GD7YSGC5R2L7WDJ2AE3XCPW6COV4STEL',
    destKey: 'GDNW6NYW5RLT6YI4NWJ27ZPLOM7GD7YSUW4CD7K6D5E4F3A2B1C0D9ESELL',
    stellarInput: `{
  "ledger": 59385112,
  "transaction": {
    "hash": "e710293fa...",
    "source_account": "GBCX7Y...",
    "fee_charged": "100 stroops",
    "operation": {
      "type": "path_payment_strict_receive",
      "asset_code": "vCOP",
      "asset_issuer": "GBVCOP...",
      "amount": "2000000.0000"
    }
  }
}`
  },
  {
    id: 'soroban',
    title: 'Liquidación Smart Contract (Soroban)',
    description: 'Dispersión automatizada de rendimientos mediante código de contrato inteligente de Stellar.',
    asset: 'USDGLO (Stellar)',
    amountUsd: 1450,
    amountCop: 5655000,
    txHash: 'f49a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a',
    sourceKey: 'GCSOROBAN7WDJ2ALR7YI4NWJ27ZPLOM7GD7YSGC5R2L7WE3XCPW6COV4V2',
    destKey: 'GDNW6NYW5RLT6YI4NWJ27ZPLOM7GD7YSUW4CD7K6D5E4F3A2B1C0D9ESELL',
    stellarInput: `{
  "ledger": 59386001,
  "transaction": {
    "hash": "f49a8b7c6...",
    "source_account": "GCSORO...",
    "events": [
      {
        "contract_id": "C7WDJ2ALR7...",
        "topic": "yield_payout",
        "data": {
          "recipient": "GDNW6N...",
          "usdc_amount": "1450.0000000"
        }
      }
    ]
  }
}`
  }
];

export default function StellarIntegrationDemo() {
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(0);
  const [step, setStep] = useState(0); // 0: Idle, 1: Stellar Ledger, 2: Zeroblanqueo API, 3: DIAN Submission, 4: Done
  const [logs, setLogs] = useState<string[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeTab, setActiveTab] = useState<'stellar' | 'zeroblanqueo' | 'dian'>('stellar');

  const currentScenario = SCENARIOS[selectedScenarioIdx];

  // Helper to add log with timestamp
  const log = (msg: string) => {
    const time = new Date().toLocaleTimeString('es-CO', { hour12: false });
    setLogs(prev => [...prev, `[${time}] ${msg}`]);
  };

  useEffect(() => {
    // Reset simulation on scenario change
    setStep(0);
    setLogs([]);
    setIsSimulating(false);
  }, [selectedScenarioIdx]);

  const startSimulation = () => {
    setIsSimulating(true);
    setStep(1);
    setLogs([]);
    
    // Step 1: Stellar Network Broadcast
    setTimeout(() => {
      log(`Conectando con Stellar RPC (Anchor Protocol)...`);
      log(`Hash de Transacción detectado: ${currentScenario.txHash.substring(0, 16)}...`);
      log(`Ledger: #${59384000 + Math.floor(Math.random() * 5000)} · Estado: Consensuado`);
      log(`Activo: ${currentScenario.asset} · Monto: ${currentScenario.amountUsd ? `$${currentScenario.amountUsd} USD` : ''} o ${currentScenario.amountCop.toLocaleString()} vCOP`);
      setStep(1);
      setActiveTab('stellar');
    }, 200);

    // Step 2: Zeroblanqueo Ingestion & Tax Valuation
    setTimeout(() => {
      setStep(2);
      log(`----------------------------------------------------`);
      log(`Zeroblanqueo API: Capturando datos del Ledger Stellar...`);
      log(`Buscando TRM Oficial del día: $3,900.00 COP`);
      const converted = (currentScenario.amountUsd * 3900).toLocaleString('es-CO');
      log(`Costo de adquisición para DIAN: $${converted} COP`);
      log(`Cálculo de Ganancia Ocasional: Método de Promedio Ponderado`);
      log(`Generando certificado criptográfico firmado legalmente.`);
      setActiveTab('zeroblanqueo');
    }, 1800);

    // Step 3: DIAN Submission
    setTimeout(() => {
      setStep(3);
      log(`----------------------------------------------------`);
      log(`Conectando con Web Service DIAN Sandbox (Nacional)...`);
      log(`Enviando Formulario XML 210 Automatizado...`);
      log(`Estructurando Renta Líquida de Criptoactivos con Firma Digital...`);
      setActiveTab('dian');
    }, 3400);

    // Step 4: Finished Completed
    setTimeout(() => {
      setStep(4);
      log(`====================================================`);
      log(`✓ PROCESO COMPLETADO SATISFACTORIAMENTE`);
      log(`DIAN Acuse de Recibo: COD-201-OK (Aceptado)`);
      log(`La transacción de Stellar ya es legal y 100% compliant en Colombia.`);
      setIsSimulating(false);
    }, 4800);
  };

  // Simulated Outputs inside code views
  const getZeroblanqueoOutput = () => {
    return `{
  "api_version": "2026.1",
  "integration": "Stellar_Horizon_L1",
  "data_fiscal": {
    "contribuyente_identificacion": "901.341.221-5",
    "moneda_origen": "${currentScenario.asset.split(' ')[0]}",
    "valor_origen": "${currentScenario.amountUsd}",
    "trm_cop_historico": 3900.00,
    "valor_en_pesos_cop": ${currentScenario.amountCop},
    "costo_adquisicion_cop": ${(currentScenario.amountCop * 0.85).toFixed(0)},
    "ganancia_neta_cop": ${(currentScenario.amountCop * 0.15).toFixed(0)},
    "impuesto_ganancia_estimado_cop": ${(currentScenario.amountCop * 0.15 * 0.15).toFixed(0)}
  },
  "signature_sha256": "8f89e210189b78291..."
}`;
  };

  const getDianOutput = () => {
    return `<?xml version="1.0" encoding="UTF-8"?>
<FormularioDIAN210 xmlns="http://www.dian.gov.co/fiscal/cripto">
  <Cabecera>
    <AñoGravable>2026</AñoGravable>
    <Concepto>Reporte de Enajenación Stellar L1</Concepto>
    <CodRecibo>XML-ST-${currentScenario.txHash.substring(0, 8).toUpperCase()}</CodRecibo>
  </Cabecera>
  <SecciónRentaCripto>
    <Renglón63_IngresosBrutos>${currentScenario.amountCop}</Renglón63_IngresosBrutos>
    <Renglón64_CostosDeducibles>${(currentScenario.amountCop * 0.85).toFixed(0)}</Renglón64_CostosDeducibles>
    <Renglón65_RentaLiquidaCripto>${(currentScenario.amountCop * 0.15).toFixed(0)}</Renglón65_RentaLiquidaCripto>
    <BlockchainProviene>Stellar_Network</BlockchainProviene>
    <CuentaHashOrigen>${currentScenario.sourceKey.substring(0, 10)}...</CuentaHashOrigen>
  </SecciónRentaCripto>
</FormularioDIAN210>`;
  };

  return (
    <div id="stellar-simulator" className="w-full bg-[#181504] border-4 border-[#2b2302] rounded-3xl p-5 text-[#fdeb87] shadow-xl font-sans relative overflow-hidden">
      <div className="absolute top-0 right-0 p-2 bg-[#faff11] text-[#1a1602] font-mono text-[9px] font-black rounded-bl-lg uppercase tracking-wider">
        Integración Nativa · Protocolo Stellar
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-3.5 border-b border-[#3b3202] gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-[#faff11]/15 text-[#faff11] rounded-lg">
            <Network className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-black text-sm text-white uppercase tracking-wider">Ecosistema Stellar a la DIAN</h3>
            <p className="text-[10px] text-amber-100/60 font-mono">Trazabilidad instantánea de stablecoins en pesos y dólares</p>
          </div>
        </div>

        {/* Scenario Picker */}
        <div className="flex gap-1.5 w-full md:w-auto">
          {SCENARIOS.map((sc, index) => (
            <button
              id={`scenario-btn-${index}`}
              key={sc.id}
              onClick={() => setSelectedScenarioIdx(index)}
              disabled={isSimulating}
              className={`flex-1 md:flex-none text-[10px] font-mono px-2.5 py-1.5 rounded-lg border transition-all ${
                selectedScenarioIdx === index
                  ? 'bg-[#f6dc12] border-[#f6dc12] text-[#1c1501] font-bold'
                  : 'bg-[#2a2409] border-amber-900/40 text-amber-200/80 hover:bg-[#38300c]'
              }`}
            >
              {sc.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Flow visualization & Console logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Left column: Visual workflow (L1 Stellar -> Zeroblanqueo API -> DIAN) */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-3 bg-[#241e06] p-4 rounded-2xl border border-amber-950/40">
          <div className="space-y-1">
            <h4 className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">Flujo de Cumplimiento</h4>
            <p className="text-[11px] text-stone-300 leading-tight">{currentScenario.description}</p>
          </div>

          <div className="space-y-3.5 py-2">
            {/* Step 1 Node */}
            <div className={`p-2.5 rounded-xl border flex items-center gap-3 transition-colors ${
              step === 1 ? 'bg-[#faff11]/15 border-[#faff11] text-white' : 'bg-[#181504]/50 border-amber-950/50 text-stone-500'
            }`}>
              <div className={`p-1.5 rounded-lg ${step === 1 ? 'bg-[#faff11] text-[#1y1504]' : 'bg-amber-950/30'}`}>
                <Network className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-mono leading-none">PASO 1: LEDGER STELLAR</div>
                <div className="text-[9px] font-semibold text-stone-300 truncate font-mono">{currentScenario.asset} Transacted</div>
              </div>
              {step > 1 && <CheckCircle className="w-4 h-4 text-emerald-400 mr-1" />}
            </div>

            {/* Step 2 Node */}
            <div className={`p-2.5 rounded-xl border flex items-center gap-3 transition-colors ${
              step === 2 ? 'bg-[#faff11]/15 border-[#faff11] text-white' : 'bg-[#181504]/50 border-amber-950/50 text-stone-500'
            }`}>
              <div className={`p-1.5 rounded-lg ${step === 2 ? 'bg-[#faff11] text-[#1y1504]' : 'bg-amber-950/30'}`}>
                <Cpu className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-mono leading-none">PASO 2: ZEROBLANQUEO</div>
                <div className="text-[9px] font-semibold text-stone-300 truncate font-mono">Conversión TRM & COP</div>
              </div>
              {step > 2 && <CheckCircle className="w-4 h-4 text-emerald-400 mr-1" />}
            </div>

            {/* Step 3 Node */}
            <div className={`p-2.5 rounded-xl border flex items-center gap-3 transition-colors ${
              step === 3 ? 'bg-[#faff11]/15 border-[#faff11] text-white' : 'bg-[#181504]/50 border-amber-950/50 text-stone-500'
            }`}>
              <div className={`p-1.5 rounded-lg ${step === 3 ? 'bg-[#faff11] text-[#1y1504]' : 'bg-amber-950/30'}`}>
                <Server className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-mono leading-none">PASO 3: REPORTAR A DIAN</div>
                <div className="text-[9px] font-semibold text-stone-300 truncate font-mono">Presentación Form 210</div>
              </div>
              {step > 3 && <CheckCircle className="w-4 h-4 text-emerald-400 mr-1" />}
            </div>
          </div>

          <button
            id="simulate-stellar-button"
            onClick={startSimulation}
            disabled={isSimulating}
            className={`w-full py-2.5 px-4 rounded-xl font-display font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
              isSimulating
                ? 'bg-[#2a2409] text-stone-400/50 cursor-not-allowed border border-amber-900/20'
                : 'bg-[#f6dc12] hover:bg-[#d8c00d] text-[#1c1501] shadow-[3px_3px_0_#2b2302] hover:translate-y-[-1px]'
            }`}
          >
            {isSimulating ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5 text-stone-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Procesando Ledgers...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Simular Conexión DIAN</span>
              </>
            )}
          </button>
        </div>

        {/* Right column: Code Terminal & Logs */}
        <div className="lg:col-span-8 flex flex-col space-y-3">
          
          {/* Output Screens */}
          <div className="flex-1 bg-[#0b0903] border-2 border-amber-900/30 rounded-2xl p-3.5 min-h-[190px] flex flex-col justify-between">
            <div className="flex border-b border-amber-950 pb-2 mb-2 justify-between items-center text-[10px] font-mono">
              <span className="text-amber-500/80 flex items-center gap-1.5 font-bold">
                <Terminal className="w-3.5 h-3.5" /> consola_consola_stellar_dian
              </span>
              <div className="flex gap-2">
                <button 
                  onClick={() => setActiveTab('stellar')}
                  className={`px-2 py-0.5 rounded transition-all ${activeTab === 'stellar' ? 'bg-[#faff11] text-[#1a1602] font-semibold' : 'text-stone-400'}`}
                >
                  1. Stellar L1 JSON
                </button>
                <button 
                  onClick={() => setActiveTab('zeroblanqueo')}
                  className={`px-2 py-0.5 rounded transition-all ${activeTab === 'zeroblanqueo' ? 'bg-[#faff11] text-[#1a1602] font-semibold' : 'text-stone-400'}`}
                >
                  2. Zeroblanqueo API
                </button>
                <button 
                  onClick={() => setActiveTab('dian')}
                  className={`px-2 py-0.5 rounded transition-all ${activeTab === 'dian' ? 'bg-[#faff11] text-[#1a1602] font-semibold' : 'text-stone-400'}`}
                >
                  3. XML DIAN
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto max-h-[160px] font-mono text-[10px] leading-relaxed text-yellow-300/90 whitespace-pre">
              {activeTab === 'stellar' && currentScenario.stellarInput}
              {activeTab === 'zeroblanqueo' && getZeroblanqueoOutput()}
              {activeTab === 'dian' && getDianOutput()}
            </div>
          </div>

          {/* Activity Logs Console */}
          <div className="bg-[#1c1806] border border-amber-950 rounded-xl p-3 h-[115px] flex flex-col justify-between">
            <div className="text-[9px] font-mono uppercase tracking-widest text-amber-500/60 pb-1.5 border-b border-amber-950 flex items-center justify-between">
              <span>Registro de Eventos en Tiempo Real</span>
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
            </div>

            <div className="flex-1 overflow-y-auto font-mono text-[9px] text-[#dbcc76] py-1.5 space-y-1">
              {logs.length === 0 ? (
                <div className="text-amber-500/30 text-center py-4 italic">
                  Presiona el botón "Simular Conexión DIAN" para iniciar la trazabilidad Stellar ...
                </div>
              ) : (
                logs.map((log, lIdx) => (
                  <div key={lIdx} className="truncate">
                    {log}
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Stellar Specs Footer */}
      <div className="mt-3.5 border-t border-[#3b3202] pt-3 flex flex-wrap gap-4 text-[9px] font-mono text-amber-200/50 justify-between items-center">
        <span>RED: Stellar Public Horizon Mainnet V18</span>
        <span>INTEGRACIÓN: Stellar-Horizon SDK to Zeroblanqueo V3 API Gateway</span>
        <span>NORMATIVIDAD: DIAN Concepto 01345 Estándar Cripto 2026</span>
      </div>
    </div>
  );
}
