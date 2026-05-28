import React, { useState, useEffect } from 'react';
import { Sparkles, DollarSign, ArrowUpRight, Check, Shield, TrendingUp, RefreshCw, Layers } from 'lucide-react';

export default function DashboardMockup() {
  const [balance, setBalance] = useState(6514);
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'Trade', asset: 'BTC / USDT', amount: '+0.045 BTC', status: 'Verificado', pnl: '+$420.00' },
    { id: 2, type: 'Swap', asset: 'ETH / SOL', amount: '12.4 SOL', status: 'Calculado', pnl: '+$185.00' },
    { id: 3, type: 'Transfer', asset: 'Binance -> Ledger', amount: '-0.25 ETH', status: 'Asociado', pnl: 'N/A' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBalance(prev => {
        const delta = (Math.random() - 0.4) * 10;
        return parseFloat((prev + delta).toFixed(2));
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-full bg-[#1e1a06]/95 text-[#fdeb87] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#2b2302] font-sans">
      {/* Tablet header */}
      <div className="bg-[#100e03] px-4 py-3 flex items-center justify-between border-b border-[#2b2302]">
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-[#ef4444]" />
          <div className="w-3.5 h-3.5 rounded-full bg-[#f59e0b]" />
          <div className="w-3.5 h-3.5 rounded-full bg-[#10b981]" />
          <span className="text-xs text-[#d1bd54] font-mono ml-2 tracking-wider">zeroblanqueo_secure_api_v3</span>
        </div>
        <div className="flex items-center gap-1.5 bg-[#252009] px-3 py-1 rounded-full text-[10px] text-[#f5db4b] font-medium font-mono border border-[#3b3202]/30">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          DIAN 2026 COMPLIANT
        </div>
      </div>

      {/* Main app space inside the tablet */}
      <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Left column: Quick Summary */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-[#2a2409]/60 p-4 rounded-xl border border-[#4d400e]/40 shadow-sm">
            <span className="text-[10px] uppercase tracking-wider text-[#d5c365] font-mono font-bold">Balance Consolidado</span>
            <div className="text-2xl font-display font-extrabold text-[#fdeb87] mt-1">
              ${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="text-[11px] text-[#22c55e] flex items-center gap-1 mt-1 font-mono">
              <TrendingUp className="w-3.5 h-3.5" />
              +14.8% este mes
            </div>
          </div>

          <div className="bg-[#2a2409]/30 p-4 rounded-xl border border-[#4d400e]/20 space-y-3">
            <div className="text-xs font-semibold text-[#fdeb87] flex items-center gap-1.5 pb-2 border-b border-[#4d400e]/20">
              <Sparkles className="w-4 h-4 text-[#fcd34d]" />
              Motor Inteligente Zeroblanqueo
            </div>
            
            <div className="space-y-2.5 text-xs text-[#d5c365]">
              <div className="flex items-start gap-2">
                <div className="bg-emerald-500/10 p-1 rounded text-emerald-400 mt-0.5">
                  <Check className="w-3 h-3" />
                </div>
                <div>
                  <div className="font-semibold text-white text-[11px]">Trazabilidad Total</div>
                  <div className="text-[10px] text-[#af9e4e]">Billeteras unificadas</div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="bg-emerald-500/10 p-1 rounded text-emerald-400 mt-0.5">
                  <Check className="w-3 h-3" />
                </div>
                <div>
                  <div className="font-semibold text-white text-[11px]">Cargabilidad de Costos</div>
                  <div className="text-[10px] text-[#af9e4e]">Cálculo automático de FIFO</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Columns: Transactions List */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-[#2a2409]/40 p-4 rounded-xl border border-[#4d400e]/30 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-[#4d400e]/30">
              <div className="text-xs font-bold text-[#fdeb87] font-sans">
                Transacciones Importadas Recientes
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> API Conectada
              </span>
            </div>

            <div className="divide-y divide-[#4d400e]/20 text-xs mt-2">
              {transactions.map((t) => (
                <div key={t.id} className="py-2.5 flex items-center justify-between gap-2 hover:bg-[#342c0c]/20 px-1 rounded transition-colors">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 bg-[#342c0c] border border-[#d5c365]/20 rounded-lg flex items-center justify-center text-xs font-mono font-bold text-[#fdeb87]">
                      {t.type[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-white text-[13px]">{t.asset}</div>
                      <div className="text-[10px] text-[#af9e4e]">{t.type}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-mono text-[12px] font-medium text-[#fdeb87]">{t.amount}</div>
                    <div className="text-[10px] text-emerald-400 flex items-center justify-end gap-1">
                      <span className="w-1 h-1 rounded-full bg-emerald-400" />
                      {t.status}
                    </div>
                  </div>

                  <div className="text-right pl-3">
                    <div className="text-[11px] font-mono font-semibold text-emerald-400">{t.pnl}</div>
                    <span className="text-[8px] uppercase tracking-wider bg-[#342c0c] text-[#fdeb87] px-1.5 py-0.5 rounded font-mono border border-[#d5c365]/10">
                      Cerrado
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 text-center bg-[#362e0b]/50 p-2 rounded-lg border border-[#4d400e]/20 text-[11px] text-[#d5c365] flex items-center justify-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#fdeb87]" />
              Sincronizando de forma segura 4 wallets más en segundo plano...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
