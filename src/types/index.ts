export interface Holding {
  id: string;
  coin: string;
  coinName: string;
  logo: string;
  holdingQty: number;
  avgBuyPrice: number;
  currentPrice: number;
  stcgGain: number;
  ltcgGain: number;
}

export interface CapitalGainsDetail {
  profits: number;
  losses: number;
}

export interface CapitalGains {
  stcg: CapitalGainsDetail;
  ltcg: CapitalGainsDetail;
}

export interface PostHarvestGains {
  stcg: {
    profits: number;
    losses: number;
    netGain: number;
  };
  ltcg: {
    profits: number;
    losses: number;
    netGain: number;
  };
  realisedGains: number;
  savings: number;
}
