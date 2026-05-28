import React from 'react';
import { Wallet, ShieldCheck, RefreshCw, BarChart2 } from 'lucide-react';
import { useHarvestStore } from '../store/useHarvestStore';

export const Navbar: React.FC = () => {
  const { fetchData, loading } = useHarvestStore();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-dark-border bg-dark-bg/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-md shadow-blue-500/20">
            <Wallet className="w-5 h-5 text-white animate-pulse-slow" />
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white tracking-wide text-lg">Koin<span className="text-blue-500">X</span></span>
              <span className="text-[10px] uppercase font-bold tracking-widest bg-blue-500/10 text-blue-400 px-1.5 py-0.5 rounded border border-blue-500/15">Tax Pro</span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium -mt-0.5">Tax Loss Harvesting Dashboard</p>
          </div>
        </div>

        {/* Navigation Items (Desktop) */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-semibold text-blue-400 flex items-center gap-1.5">
            <BarChart2 className="w-4 h-4" /> Dashboard
          </a>
          <a href="#" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Tax Reports
          </a>
        </nav>

        {/* Quick Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => fetchData()}
            disabled={loading}
            className="flex items-center justify-center p-2 rounded-lg bg-dark-surface border border-dark-border text-slate-300 hover:text-white hover:bg-dark-card transition-all disabled:opacity-50"
            title="Reload API data"
            aria-label="Reload API data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-surface border border-dark-border">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-semibold text-slate-300">Live Portfolio</span>
          </div>
        </div>

      </div>
    </header>
  );
};
