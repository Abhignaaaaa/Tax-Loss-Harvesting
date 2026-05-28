import React from 'react';
import { Card } from './Card';
import { useHarvestStore } from '../store/useHarvestStore';
import { formatCurrency, calculateNetGain } from '../utils/formatters';
import { TrendingDown, ShieldAlert, ArrowDownRight, Layers } from 'lucide-react';

export const CapitalGains: React.FC = () => {
  const { capitalGains, getCalculations } = useHarvestStore();
  
  if (!capitalGains) return null;

  // Pre-Harvest Calculations
  const preStcgNet = calculateNetGain(capitalGains.stcg.profits, capitalGains.stcg.losses);
  const preLtcgNet = calculateNetGain(capitalGains.ltcg.profits, capitalGains.ltcg.losses);
  const preRealisedGains = preStcgNet + preLtcgNet;

  // Post-Harvest Calculations
  const post = getCalculations();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
      
      {/* 1. Pre-Harvesting Card */}
      <Card className="p-6 bg-gradient-to-br from-dark-surface to-dark-card border-dark-border">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-dark-border/40">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-slate-400" />
            <h3 className="font-bold text-white text-base">Pre-Harvesting Status</h3>
          </div>
          <span className="text-xs font-semibold bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700">
            Initial State
          </span>
        </div>

        <div className="space-y-4">
          {/* STCG Section */}
          <div className="p-4 rounded-xl bg-dark-bg/40 border border-dark-border/30">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Short Term Capital Gains (STCG)</p>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="text-[10px] font-semibold text-slate-400 block">Profits</span>
                <span className="text-sm font-bold text-emerald-400">{formatCurrency(capitalGains.stcg.profits)}</span>
              </div>
              <div>
                <span className="text-[10px] font-semibold text-slate-400 block">Losses</span>
                <span className="text-sm font-bold text-rose-400">{formatCurrency(capitalGains.stcg.losses)}</span>
              </div>
              <div className="text-right border-l border-dark-border/40 pl-2">
                <span className="text-[10px] font-semibold text-slate-400 block">Net Gain</span>
                <span className={`text-sm font-bold ${preStcgNet >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {formatCurrency(preStcgNet)}
                </span>
              </div>
            </div>
          </div>

          {/* LTCG Section */}
          <div className="p-4 rounded-xl bg-dark-bg/40 border border-dark-border/30">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Long Term Capital Gains (LTCG)</p>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="text-[10px] font-semibold text-slate-400 block">Profits</span>
                <span className="text-sm font-bold text-emerald-400">{formatCurrency(capitalGains.ltcg.profits)}</span>
              </div>
              <div>
                <span className="text-[10px] font-semibold text-slate-400 block">Losses</span>
                <span className="text-sm font-bold text-rose-400">{formatCurrency(capitalGains.ltcg.losses)}</span>
              </div>
              <div className="text-right border-l border-dark-border/40 pl-2">
                <span className="text-[10px] font-semibold text-slate-400 block">Net Gain</span>
                <span className={`text-sm font-bold ${preLtcgNet >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {formatCurrency(preLtcgNet)}
                </span>
              </div>
            </div>
          </div>

          {/* Total Realised Gains */}
          <div className="pt-4 border-t border-dark-border/40 flex justify-between items-center">
            <div>
              <span className="text-xs font-semibold text-slate-400 block">Total Realised Capital Gains</span>
              <p className="text-xs text-slate-500 font-medium">Sum of Net STCG & Net LTCG</p>
            </div>
            <span className={`text-lg font-bold ${preRealisedGains >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {formatCurrency(preRealisedGains)}
            </span>
          </div>
        </div>
      </Card>

      {/* 2. Post-Harvesting Card */}
      <Card className="p-6 bg-gradient-to-br from-dark-surface to-dark-card border-dark-border relative overflow-hidden">
        {/* Subtle decorative tax shield watermark icon */}
        <ShieldAlert className="absolute right-4 bottom-4 w-32 h-32 text-slate-800/10 pointer-events-none" />

        <div className="flex items-center justify-between pb-4 mb-4 border-b border-dark-border/40">
          <div className="flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-blue-400" />
            <h3 className="font-bold text-white text-base">Post-Harvesting (Simulated)</h3>
          </div>
          <span className="text-xs font-semibold bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/25">
            Real-time Update
          </span>
        </div>

        <div className="space-y-4">
          {/* Simulated STCG Section */}
          <div className="p-4 rounded-xl bg-dark-bg/40 border border-dark-border/30 relative">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Simulated STCG</p>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="text-[10px] font-semibold text-slate-400 block">Profits</span>
                <span className="text-sm font-bold text-emerald-400">
                  {formatCurrency(post.stcg.profits)}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-semibold text-slate-400 block">Losses</span>
                <span className="text-sm font-bold text-rose-400">
                  {formatCurrency(post.stcg.losses)}
                  {post.stcg.losses > capitalGains.stcg.losses && (
                    <span className="text-[9px] text-rose-300 block font-normal">
                      (+{formatCurrency(post.stcg.losses - capitalGains.stcg.losses)})
                    </span>
                  )}
                </span>
              </div>
              <div className="text-right border-l border-dark-border/40 pl-2">
                <span className="text-[10px] font-semibold text-slate-400 block">Net Gain</span>
                <span className={`text-sm font-bold ${post.stcg.netGain >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {formatCurrency(post.stcg.netGain)}
                </span>
              </div>
            </div>
          </div>

          {/* Simulated LTCG Section */}
          <div className="p-4 rounded-xl bg-dark-bg/40 border border-dark-border/30 relative">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Simulated LTCG</p>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="text-[10px] font-semibold text-slate-400 block">Profits</span>
                <span className="text-sm font-bold text-emerald-400">
                  {formatCurrency(post.ltcg.profits)}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-semibold text-slate-400 block">Losses</span>
                <span className="text-sm font-bold text-rose-400">
                  {formatCurrency(post.ltcg.losses)}
                  {post.ltcg.losses > capitalGains.ltcg.losses && (
                    <span className="text-[9px] text-rose-300 block font-normal">
                      (+{formatCurrency(post.ltcg.losses - capitalGains.ltcg.losses)})
                    </span>
                  )}
                </span>
              </div>
              <div className="text-right border-l border-dark-border/40 pl-2">
                <span className="text-[10px] font-semibold text-slate-400 block">Net Gain</span>
                <span className={`text-sm font-bold ${post.ltcg.netGain >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {formatCurrency(post.ltcg.netGain)}
                </span>
              </div>
            </div>
          </div>

          {/* Total Realised Gains Comparison */}
          <div className="pt-4 border-t border-dark-border/40 flex justify-between items-center">
            <div>
              <span className="text-xs font-semibold text-slate-400 block">Simulated Realised Capital Gains</span>
              <p className="text-xs text-slate-500 font-medium">After booking selected asset positions</p>
            </div>
            <div className="text-right">
              <span className={`text-lg font-bold ${post.realisedGains >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {formatCurrency(post.realisedGains)}
              </span>
              {post.realisedGains < preRealisedGains && (
                <div className="text-[10px] text-blue-400 font-bold flex items-center justify-end gap-0.5">
                  <ArrowDownRight className="w-3.5 h-3.5" />
                  Reduced by {formatCurrency(preRealisedGains - post.realisedGains)}
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>

    </div>
  );
};
