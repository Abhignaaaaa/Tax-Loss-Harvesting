import React, { useEffect, useState } from 'react';
import { useHarvestStore } from '../store/useHarvestStore';
import { Navbar } from '../components/Navbar';
import { CapitalGains } from '../components/CapitalGains';
import { TaxSavings } from '../components/TaxSavings';
import { HoldingsTable } from '../components/HoldingsTable';
import { CardSkeleton, TableRowSkeleton } from '../components/Skeleton';
import { AlertCircle, RefreshCw, HelpCircle } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { fetchData, loading, error, holdings, capitalGains } = useHarvestStore();
  const [triggerCount, setTriggerCount] = useState(0);

  useEffect(() => {
    fetchData();
  }, [fetchData, triggerCount]);

  const handleRetry = () => {
    // Increment to trigger reload
    setTriggerCount(prev => prev + 1);
  };

  const handleForceError = () => {
    // Force fetchData to fail
    fetchData(true);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
        
        {/* Dashboard Title Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-dark-border/30 pb-6">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-2">
              Tax Loss Harvesting <span className="text-xs uppercase font-extrabold tracking-wider bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded border border-emerald-500/20">FY 2026-27</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Offset your short-term and long-term capital gains tax by selling digital assets currently trading at a loss.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Simulation utility trigger buttons */}
            <button
              onClick={handleForceError}
              className="text-xs font-bold text-rose-400/80 hover:text-rose-300 px-3 py-1.5 rounded-lg border border-rose-500/20 hover:bg-rose-500/10 transition-all"
              title="Force a mock network error to inspect the retry boundary"
            >
              Simulate Error
            </button>
            
            <a 
              href="https://koinx.notion.site/KoinX-Tax-Loss-Harvesting-Assignment-1eeda378a243800b96fcd67178aa77dd"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-slate-400 hover:text-white px-3 py-1.5 rounded-lg border border-dark-border hover:bg-dark-card transition-all flex items-center gap-1.5"
            >
              <HelpCircle className="w-3.5 h-3.5" /> Specs
            </a>
          </div>
        </div>

        {/* LOADING STATE */}
        {loading && !holdings.length && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CardSkeleton />
              <CardSkeleton />
            </div>
            <div className="bg-dark-surface border border-dark-border rounded-2xl p-6 space-y-4">
              <div className="h-6 w-48 bg-dark-accent/40 animate-pulse rounded"></div>
              <table className="w-full">
                <tbody>
                  <TableRowSkeleton />
                  <TableRowSkeleton />
                  <TableRowSkeleton />
                  <TableRowSkeleton />
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ERROR STATE */}
        {error && (
          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-8 max-w-xl mx-auto text-center space-y-4 animate-slide-up">
            <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
            <div>
              <h3 className="text-lg font-bold text-white">Something went wrong</h3>
              <p className="text-sm text-slate-400 mt-1">{error}</p>
            </div>
            <button
              onClick={handleRetry}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm transition-all shadow-md shadow-blue-500/10 flex items-center gap-2 mx-auto active:scale-95"
            >
              <RefreshCw className="w-4 h-4" /> Retry Connection
            </button>
          </div>
        )}

        {/* CONTENT LOADED STATE */}
        {!loading && !error && holdings.length > 0 && capitalGains && (
          <div className="space-y-8 animate-fade-in">
            {/* Confetti-powered tax savings banner */}
            <TaxSavings />

            {/* Pre and Post harvesting comparison section */}
            <CapitalGains />

            {/* Info Notice Box */}
            <div className="rounded-2xl bg-dark-surface/40 border border-dark-border/40 p-4 flex items-start gap-3">
              <InfoNotice />
            </div>

            {/* Main Interactive Holdings Table */}
            <HoldingsTable />
          </div>
        )}

      </main>

      {/* Footer Details */}
      <footer className="border-t border-dark-border/20 py-8 bg-dark-bg/60 text-center text-xs text-slate-500 mt-auto">
        <p>© {new Date().getFullYear()} KoinX. Built for KoinX Frontend Internship Technical Assessment.</p>
        <p className="mt-1">Calculations are modeled according to tax set-off rules. Not financial or tax advice.</p>
      </footer>
    </div>
  );
};

// Internal info helper
const InfoNotice: React.FC = () => {
  return (
    <>
      <div className="bg-blue-500/10 p-2 rounded-lg border border-blue-500/20 text-blue-400 shrink-0">
        <AlertCircle className="w-5 h-5" />
      </div>
      <div className="space-y-1">
        <h4 className="text-xs font-bold text-white uppercase tracking-wider">How Tax Loss Harvesting Works</h4>
        <p className="text-xs text-slate-400 leading-relaxed">
          Offset short-term capital losses (STCL) against short-term gains (STCG) or long-term gains (LTCG), and long-term capital losses (LTCL) exclusively against long-term gains (LTCG). Check the box next to any asset trading at a loss to simulate tax offsets and check your savings dynamically above.
        </p>
      </div>
    </>
  );
};
