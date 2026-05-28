import { create } from 'zustand';
import type { Holding, CapitalGains, PostHarvestGains } from '../types';
import { fetchHoldings, fetchCapitalGains } from '../services/api';
import { calculateNetGain, calculateHarvestedGains, formatCurrency } from '../utils/formatters';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface HarvestState {
  holdings: Holding[];
  capitalGains: CapitalGains | null;
  selectedHoldings: string[];
  toasts: ToastMessage[];
  loading: boolean;
  error: string | null;
  
  // Actions
  fetchData: (forceError?: boolean) => Promise<void>;
  toggleHolding: (id: string) => void;
  toggleAll: (checked: boolean) => void;
  clearSelections: () => void;
  addToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
  
  // Computed Calculations
  getCalculations: () => PostHarvestGains;
}

const LOCAL_STORAGE_KEY = 'koinx_tax_harvest_selected';

const getSavedSelections = (): string[] => {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error('Failed to load selections from localStorage', e);
    return [];
  }
};

const saveSelections = (ids: string[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(ids));
  } catch (e) {
    console.error('Failed to save selections to localStorage', e);
  }
};

export const useHarvestStore = create<HarvestState>((set, get) => ({
  holdings: [],
  capitalGains: null,
  selectedHoldings: getSavedSelections(),
  toasts: [],
  loading: false,
  error: null,
  
  fetchData: async (forceError = false) => {
    set({ loading: true, error: null });
    try {
      const [holdings, capitalGains] = await Promise.all([
        fetchHoldings(forceError),
        fetchCapitalGains(forceError)
      ]);
      set({ holdings, capitalGains, loading: false });
    } catch (err: any) {
      set({ error: err.message || 'An error occurred while fetching data.', loading: false });
    }
  },
  
  addToast: (message, type = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    set(state => ({
      toasts: [...state.toasts, { id, message, type }]
    }));
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
      get().removeToast(id);
    }, 4000);
  },
  
  removeToast: (id) => {
    set(state => ({
      toasts: state.toasts.filter(t => t.id !== id)
    }));
  },
  
  toggleHolding: (id) => {
    const { selectedHoldings, holdings, addToast } = get();
    const isSelected = selectedHoldings.includes(id);
    const updated = isSelected
      ? selectedHoldings.filter(item => item !== id)
      : [...selectedHoldings, id];
      
    set({ selectedHoldings: updated });
    saveSelections(updated);
    
    const holding = holdings.find(h => h.id === id);
    if (holding) {
      if (!isSelected) {
        const totalLoss = (holding.stcgGain < 0 ? Math.abs(holding.stcgGain) : 0) + 
                          (holding.ltcgGain < 0 ? Math.abs(holding.ltcgGain) : 0);
        if (totalLoss > 0) {
          addToast(`Selected ${holding.coinName} to harvest ${formatCurrency(totalLoss)} in tax losses!`, 'success');
        } else {
          addToast(`Selected ${holding.coinName} (Gains: ${formatCurrency(holding.stcgGain + holding.ltcgGain)})`, 'info');
        }
      } else {
        addToast(`Deselected ${holding.coinName} from tax harvesting.`, 'info');
      }
    }
  },
  
  toggleAll: (checked) => {
    const { holdings, addToast } = get();
    const updated = checked ? holdings.map(h => h.id) : [];
    set({ selectedHoldings: updated });
    saveSelections(updated);
    
    if (checked) {
      addToast('Selected all assets for tax loss harvesting analysis.', 'success');
    } else {
      addToast('Cleared all asset selections.', 'info');
    }
  },
  
  clearSelections: () => {
    set({ selectedHoldings: [] });
    saveSelections([]);
    get().addToast('Cleared all holdings selections.', 'info');
  },
  
  getCalculations: (): PostHarvestGains => {
    const { capitalGains, holdings, selectedHoldings } = get();
    
    const defaultGains: PostHarvestGains = {
      stcg: { profits: 0, losses: 0, netGain: 0 },
      ltcg: { profits: 0, losses: 0, netGain: 0 },
      realisedGains: 0,
      savings: 0,
    };
    
    if (!capitalGains) return defaultGains;
    
    // 1. Initialise pre-harvest values
    const preStcg = {
      profits: capitalGains.stcg.profits,
      losses: capitalGains.stcg.losses,
      netGain: calculateNetGain(capitalGains.stcg.profits, capitalGains.stcg.losses)
    };
    
    const preLtcg = {
      profits: capitalGains.ltcg.profits,
      losses: capitalGains.ltcg.losses,
      netGain: calculateNetGain(capitalGains.ltcg.profits, capitalGains.ltcg.losses)
    };
    
    const preRealisedGains = preStcg.netGain + preLtcg.netGain;
    
    // 2. Start post-harvest values equal to pre-harvest
    let postStcgProfits = preStcg.profits;
    let postStcgLosses = preStcg.losses;
    let postLtcgProfits = preLtcg.profits;
    let postLtcgLosses = preLtcg.losses;
    
    // 3. Accumulate selected holdings
    selectedHoldings.forEach(id => {
      const holding = holdings.find(h => h.id === id);
      if (!holding) return;
      
      // Short-Term Gain impact
      if (holding.stcgGain > 0) {
        postStcgProfits += holding.stcgGain;
      } else if (holding.stcgGain < 0) {
        postStcgLosses += Math.abs(holding.stcgGain);
      }
      
      // Long-Term Gain impact
      if (holding.ltcgGain > 0) {
        postLtcgProfits += holding.ltcgGain;
      } else if (holding.ltcgGain < 0) {
        postLtcgLosses += Math.abs(holding.ltcgGain);
      }
    });
    
    // 4. Calculate Net Post Gains
    const postNetStcg = calculateNetGain(postStcgProfits, postStcgLosses);
    const postNetLtcg = calculateNetGain(postLtcgProfits, postLtcgLosses);
    const postRealisedGains = postNetStcg + postNetLtcg;
    
    // 5. Calculate Savings (only if post realized gains < pre realized gains)
    const savings = calculateHarvestedGains(preRealisedGains, postRealisedGains);
    
    return {
      stcg: {
        profits: postStcgProfits,
        losses: postStcgLosses,
        netGain: postNetStcg,
      },
      ltcg: {
        profits: postLtcgProfits,
        losses: postLtcgLosses,
        netGain: postNetLtcg,
      },
      realisedGains: postRealisedGains,
      savings,
    };
  }
}));
