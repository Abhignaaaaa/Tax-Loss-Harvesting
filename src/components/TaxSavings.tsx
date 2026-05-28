import React, { useEffect, useRef } from 'react';
import { Card } from './Card';
import { useHarvestStore } from '../store/useHarvestStore';
import { formatCurrency } from '../utils/formatters';
import { Sparkles, ArrowRight, BookOpen } from 'lucide-react';
import confetti from 'canvas-confetti';

export const TaxSavings: React.FC = () => {
  const { getCalculations, selectedHoldings } = useHarvestStore();
  const { savings } = getCalculations();
  
  const prevSavingsRef = useRef(savings);

  useEffect(() => {
    // Trigger confetti if savings increase
    if (savings > prevSavingsRef.current && savings > 0) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#3B82F6', '#60A5FA', '#10B981', '#F59E0B'],
      });
    }
    prevSavingsRef.current = savings;
  }, [savings]);

  // If there are no savings, we don't render the savings alert card.
  if (savings <= 0) return null;

  return (
    <Card 
      variant="highlight" 
      animate={false} 
      className="p-6 bg-gradient-to-r from-blue-600 to-indigo-700 border-none relative overflow-hidden"
    >
      {/* Decorative ambient lighting spheres */}
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-blue-400/20 blur-3xl"></div>
      <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-indigo-500/20 blur-3xl"></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            <div className="bg-white/10 p-1.5 rounded-lg border border-white/10 animate-bounce">
              <Sparkles className="w-5 h-5 text-yellow-300" />
            </div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-blue-200">
              Tax Harvesting Strategy Active
            </span>
          </div>
          <h2 className="text-2xl font-black text-white leading-tight">
            You’re going to save <span className="underline decoration-yellow-400 underline-offset-4">{formatCurrency(savings)}</span> in net gains tax!
          </h2>
          <p className="text-sm text-blue-100 font-medium">
            By selling the selected assets, you will realize {formatCurrency(savings)} in capital losses to offset your current taxable profits.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 justify-center shrink-0">
          <div className="bg-slate-900/35 border border-white/10 backdrop-blur-md rounded-xl p-3.5 flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-blue-300 shrink-0" />
            <div>
              <p className="text-[10px] text-blue-200 uppercase font-extrabold tracking-wider">Sell Order Guide</p>
              <p className="text-xs font-semibold text-white">Sell "{selectedHoldings.length}" selected asset amounts</p>
            </div>
          </div>
          
          <button 
            onClick={() => {
              confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.5 }
              });
            }}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-indigo-700 font-bold text-sm hover:bg-slate-100 active:scale-95 transition-all shadow-lg shadow-black/20"
          >
            Execute Harvest <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Card>
  );
};
