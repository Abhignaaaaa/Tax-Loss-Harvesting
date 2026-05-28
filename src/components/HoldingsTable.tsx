import React, { useState, useMemo } from 'react';
import { useHarvestStore } from '../store/useHarvestStore';
import { formatCurrency } from '../utils/formatters';
import { Search, Info, TrendingDown, Layers, Filter, CheckCircle2 } from 'lucide-react';

export const HoldingsTable: React.FC = () => {
  const { holdings, selectedHoldings, toggleHolding, toggleAll, clearSelections } = useHarvestStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLossOnly, setFilterLossOnly] = useState(false);

  // Filter and Search logic
  const filteredHoldings = useMemo(() => {
    return holdings.filter(holding => {
      // 1. Apply Search Query
      const matchSearch =
        holding.coin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        holding.coinName.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. Apply Loss-Only Filter (Tax loss harvesting opportunities)
      const hasLoss = holding.stcgGain < 0 || holding.ltcgGain < 0;
      const matchFilter = filterLossOnly ? hasLoss : true;

      return matchSearch && matchFilter;
    });
  }, [holdings, searchQuery, filterLossOnly]);

  // Bulk selection check states
  const isAllSelected = useMemo(() => {
    if (filteredHoldings.length === 0) return false;
    return filteredHoldings.every(h => selectedHoldings.includes(h.id));
  }, [filteredHoldings, selectedHoldings]);

  const isSomeSelected = useMemo(() => {
    if (filteredHoldings.length === 0) return false;
    const selectedCount = filteredHoldings.filter(h => selectedHoldings.includes(h.id)).length;
    return selectedCount > 0 && selectedCount < filteredHoldings.length;
  }, [filteredHoldings, selectedHoldings]);

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    const shouldSelect = e.target.checked;
    const filteredIds = filteredHoldings.map(h => h.id);
    const storeSelected = [...selectedHoldings];
    
    let nextSelected: string[];
    if (shouldSelect) {
      nextSelected = Array.from(new Set([...storeSelected, ...filteredIds]));
    } else {
      nextSelected = storeSelected.filter(id => !filteredIds.includes(id));
    }
    
    if (searchQuery === '' && !filterLossOnly) {
      toggleAll(shouldSelect);
    } else {
      useHarvestStore.setState({ selectedHoldings: nextSelected });
      localStorage.setItem('koinx_tax_harvest_selected', JSON.stringify(nextSelected));
    }
  };

  return (
    <div className="bg-dark-surface border border-dark-border rounded-2xl overflow-hidden shadow-xl shadow-black/20 flex flex-col w-full animate-fade-in">
      
      {/* Table Header Filters */}
      <div className="p-5 border-b border-dark-border/40 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-dark-card/30">
        <div>
          <h3 className="font-bold text-white text-base">Crypto Asset Holdings</h3>
          <p className="text-xs text-slate-400 font-medium mt-0.5">Select underperforming assets to book losses and save taxes.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search box */}
          <div className="relative max-w-xs w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search assets (BTC, ETH...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 w-full text-xs rounded-xl bg-dark-bg border border-dark-border text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/25 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-[10px] uppercase font-bold text-slate-400 hover:text-slate-200"
              >
                Clear
              </button>
            )}
          </div>

          {/* Toggle buttons/Tabs */}
          <div className="flex items-center rounded-xl bg-dark-bg p-1 border border-dark-border select-none">
            <button
              onClick={() => setFilterLossOnly(false)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                !filterLossOnly
                  ? 'bg-dark-accent text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> All Assets
            </button>
            <button
              onClick={() => setFilterLossOnly(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                filterLossOnly
                  ? 'bg-dark-accent text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <TrendingDown className="w-3.5 h-3.5 text-rose-400" /> Tax-Saving Opportunities
            </button>
          </div>

          {/* Clear selection helper */}
          {selectedHoldings.length > 0 && (
            <button
              onClick={clearSelections}
              className="text-xs font-bold text-slate-400 hover:text-white px-3 py-2 rounded-xl bg-dark-bg hover:bg-dark-accent border border-dark-border transition-all flex items-center gap-1.5"
            >
              Clear Selected ({selectedHoldings.length})
            </button>
          )}
        </div>
      </div>

      {/* Main Table Layout */}
      <div className="overflow-x-auto w-full scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
        <table className="w-full text-left border-collapse min-w-[850px]">
          {/* Sticky Header */}
          <thead className="bg-dark-card/50 text-slate-400 font-bold text-xs uppercase tracking-wider sticky top-0 z-10 border-b border-dark-border/40 backdrop-blur-md">
            <tr>
              <th className="p-4 w-12 text-center">
                <div className="flex items-center justify-center">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = isSomeSelected;
                    }}
                    onChange={handleSelectAll}
                    className="w-4.5 h-4.5 rounded border-dark-border bg-dark-bg text-blue-600 focus:ring-blue-500 focus:ring-offset-dark-surface focus:ring-offset-2 accent-blue-500 cursor-pointer"
                    aria-label="Select all holdings"
                  />
                </div>
              </th>
              <th className="p-4">Asset</th>
              <th className="p-4">Holdings / Avg Buy Price</th>
              <th className="p-4">Current Price</th>
              <th className="p-4 flex items-center gap-1">
                Short-Term Gain 
                <span className="group relative">
                  <Info className="w-3.5 h-3.5 text-slate-500 cursor-help" />
                  <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 rounded bg-slate-900 border border-slate-700 text-[10px] text-slate-300 font-medium normal-case leading-normal shadow-xl opacity-0 group-hover:opacity-100 transition-opacity z-20">
                    Gain or loss on assets held for less than 12 months.
                  </span>
                </span>
              </th>
              <th className="p-4">
                <span className="flex items-center gap-1">
                  Long-Term Gain
                  <span className="group relative">
                    <Info className="w-3.5 h-3.5 text-slate-500 cursor-help" />
                    <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 rounded bg-slate-900 border border-slate-700 text-[10px] text-slate-300 font-medium normal-case leading-normal shadow-xl opacity-0 group-hover:opacity-100 transition-opacity z-20">
                      Gain or loss on assets held for more than 12 months.
                    </span>
                  </span>
                </span>
              </th>
              <th className="p-4 text-right">Amount to Sell</th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-dark-border/30 text-sm">
            {filteredHoldings.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-10 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Filter className="w-8 h-8 text-slate-500" />
                    <p className="font-semibold text-slate-300">No assets found</p>
                    <p className="text-xs text-slate-500">
                      Try clearing your search query or switching from tax-saving mode.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredHoldings.map((holding) => {
                const isSelected = selectedHoldings.includes(holding.id);
                
                return (
                  <tr
                    key={holding.id}
                    className={`hover:bg-dark-card/30 transition-colors group cursor-pointer ${
                      isSelected ? 'bg-blue-500/[0.03] hover:bg-blue-500/[0.05]' : ''
                    }`}
                    onClick={() => toggleHolding(holding.id)}
                  >
                    {/* Checkbox cell */}
                    <td 
                      className="p-4 text-center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleHolding(holding.id)}
                          className="w-4.5 h-4.5 rounded border-dark-border bg-dark-bg text-blue-600 focus:ring-blue-500 focus:ring-offset-dark-surface focus:ring-offset-2 accent-blue-500 cursor-pointer"
                          aria-label={`Select ${holding.coinName}`}
                        />
                      </div>
                    </td>
                    
                    {/* Asset Cell */}
                    <td className="p-4 font-semibold text-white">
                      <div className="flex items-center gap-3">
                        <img
                          src={holding.logo}
                          alt={holding.coinName}
                          className="w-7 h-7 rounded-full bg-slate-800 p-0.5 object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `https://placehold.co/100x100/121620/FFFFFF?text=${holding.coin}`;
                          }}
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm">{holding.coin}</span>
                            {isSelected && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 animate-fade-in" />
                            )}
                          </div>
                          <span className="text-xs text-slate-400 font-medium block">
                            {holding.coinName}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Holdings / Avg Price */}
                    <td className="p-4 text-slate-200">
                      <span className="font-semibold">{holding.holdingQty} {holding.coin}</span>
                      <span className="text-xs text-slate-400 font-medium block">
                        Avg: {formatCurrency(holding.avgBuyPrice)}
                      </span>
                    </td>

                    {/* Current Price */}
                    <td className="p-4 font-semibold text-slate-200">
                      {formatCurrency(holding.currentPrice)}
                    </td>

                    {/* Short-Term Gain */}
                    <td className="p-4">
                      {holding.stcgGain === 0 ? (
                        <span className="text-slate-500 font-semibold">-</span>
                      ) : (
                        <span
                          className={`font-semibold text-xs px-2.5 py-1 rounded-lg ${
                            holding.stcgGain > 0
                              ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/10'
                              : 'text-rose-400 bg-rose-500/10 border border-rose-500/10'
                          }`}
                        >
                          {holding.stcgGain > 0 ? '+' : ''}
                          {formatCurrency(holding.stcgGain)}
                        </span>
                      )}
                    </td>

                    {/* Long-Term Gain */}
                    <td className="p-4">
                      {holding.ltcgGain === 0 ? (
                        <span className="text-slate-500 font-semibold">-</span>
                      ) : (
                        <span
                          className={`font-semibold text-xs px-2.5 py-1 rounded-lg ${
                            holding.ltcgGain > 0
                              ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/10'
                              : 'text-rose-400 bg-rose-500/10 border border-rose-500/10'
                          }`}
                        >
                          {holding.ltcgGain > 0 ? '+' : ''}
                          {formatCurrency(holding.ltcgGain)}
                        </span>
                      )}
                    </td>

                    {/* Amount to Sell */}
                    <td className="p-4 text-right font-bold text-slate-300">
                      {isSelected ? (
                        <div className="text-right">
                          <span className="text-blue-400 animate-pulse-slow">
                            {holding.holdingQty} {holding.coin}
                          </span>
                          <span className="text-[10px] text-slate-400 font-semibold block uppercase tracking-wider">
                            Realise {formatCurrency(Math.abs(holding.stcgGain + holding.ltcgGain))} Loss
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-600 font-medium">-</span>
                      )}
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>

        </table>
      </div>
      
      {/* Table Footer Stats */}
      <div className="p-4 border-t border-dark-border/40 flex justify-between items-center bg-dark-card/20 text-xs font-semibold text-slate-400">
        <span>Showing {filteredHoldings.length} of {holdings.length} assets</span>
        <span>Selected: {selectedHoldings.length} assets</span>
      </div>

    </div>
  );
};
