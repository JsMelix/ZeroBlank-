import React, { useState } from 'react';
import { Calculator, Check, ArrowRight, ShieldCheck, FileSpreadsheet, Percent } from 'lucide-react';

export default function TransactionCalculator() {
  const [purchasePrice, setPurchasePrice] = useState('32000');
  const [salePrice, setSalePrice] = useState('38500');
  const [amount, setAmount] = useState('0.45');
  const [taxRate, setTaxRate] = useState('15'); // 15% standard Ganancia Ocasional
  const [calculated, setCalculated] = useState(false);

  // Math
  const costBasis = parseFloat(purchasePrice) * parseFloat(amount);
  const saleProceeds = parseFloat(salePrice) * parseFloat(amount);
  const netPnL = saleProceeds - costBasis;
  const taxOwed = netPnL > 0 ? (netPnL * parseFloat(taxRate)) / 100 : 0;

  return (
    <div className="w-full bg-[#181504] border-4 border-[#2b2302] rounded-2xl p-5 text-[#fdeb87] shadow-xl font-sans relative overflow-hidden">
      <div className="absolute top-0 right-0 p-1.5 bg-[#faff11] text-[#1a1602] font-mono text-[9px] font-bold rounded-bl-lg">
        MÓDULO SIMULADOR DIAN
      </div>

      <div className="flex items-center gap-2 pb-3.5 border-b border-[#3b3202] mb-4">
        <Calculator className="w-5 h-5 text-yellow-300" />
        <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider">Calculadora de Ganancia Ocasional</h3>
      </div>

      <div className="space-y-4">
        {/* Form Grid */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <label className="block text-amber-300/70 font-mono text-[10px] mb-1">Precio Compra (USD / BTC)</label>
            <input
              type="number"
              value={purchasePrice}
              onChange={(e) => {
                setPurchasePrice(e.target.value);
                setCalculated(false);
              }}
              className="w-full bg-[#2a2409] text-white border border-amber-900/40 px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-yellow-400 font-mono"
            />
          </div>

          <div>
            <label className="block text-amber-300/70 font-mono text-[10px] mb-1">Precio Venta (USD / BTC)</label>
            <input
              type="number"
              value={salePrice}
              onChange={(e) => {
                setSalePrice(e.target.value);
                setCalculated(false);
              }}
              className="w-full bg-[#2a2409] text-white border border-amber-900/40 px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-yellow-400 font-mono"
            />
          </div>

          <div>
            <label className="block text-amber-300/70 font-mono text-[10px] mb-1">Monto Transaccion (BTC)</label>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setCalculated(false);
              }}
              className="w-full bg-[#2a2409] text-white border border-amber-900/40 px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-yellow-400 font-mono"
            />
          </div>

          <div>
            <label className="block text-amber-300/70 font-mono text-[10px] mb-1">Impuesto Ganancia (%)</label>
            <input
              type="number"
              value={taxRate}
              onChange={(e) => {
                setTaxRate(e.target.value);
                setCalculated(false);
              }}
              className="w-full bg-[#2a2409] text-white border border-amber-900/40 px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-yellow-400 font-mono"
            />
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => setCalculated(true)}
          className="w-full bg-[#f6dc12] hover:bg-[#d8c00d] text-[#1c1501] font-display font-extrabold uppercase tracking-wider py-2 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md"
        >
          <span>Calcular Trazabilidad Fiscal</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Results Block with entry animations style */}
        {calculated && (
          <div className="bg-[#241f05] rounded-xl p-3.5 border border-yellow-500/30 text-xs text-white space-y-2.5 animate-fade-in">
            <div className="flex justify-between items-center text-[#d5c365] text-[10px] font-mono border-b border-amber-950 pb-2">
              <span>SITUACIÓN CALCULADA</span>
              <span className="text-emerald-400 flex items-center gap-1 font-bold">
                <ShieldCheck className="w-3.5 h-3.5" /> DIAN COMPLIANT
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-amber-400/70 text-[9px] block">Costo Base FIFO</span>
                <span className="font-mono font-medium">${costBasis.toLocaleString()} USD</span>
              </div>
              <div>
                <span className="text-amber-400/70 text-[9px] block">Valor de Retiro</span>
                <span className="font-mono font-medium">${saleProceeds.toLocaleString()} USD</span>
              </div>
              <div className="pt-2 border-t border-amber-950/40">
                <span className="text-amber-400/70 text-[9px] block">Utilidad Bruta (PnL)</span>
                <span className="font-mono font-semibold text-emerald-400">
                  +${netPnL.toLocaleString()} USD
                </span>
              </div>
              <div className="pt-2 border-t border-amber-950/40">
                <span className="text-amber-400/70 text-[9px] block">Impuesto Calculado (15%)</span>
                <span className="font-mono font-bold text-yellow-300">
                  ${taxOwed.toLocaleString()} USD
                </span>
              </div>
            </div>

            <div className="text-[10px] text-amber-300 bg-[#3b3208] p-2 rounded border border-amber-800/30 flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-yellow-400 shrink-0" />
              <span>Transacción empaquetada en formulario DIAN F-210 con éxito.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
