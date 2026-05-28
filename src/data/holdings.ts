import type { Holding } from '../types';

export const holdingsData: Holding[] = [
  {
    id: 'btc',
    coin: 'BTC',
    coinName: 'Bitcoin',
    logo: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png',
    holdingQty: 0.85,
    avgBuyPrice: 5420000.00,
    currentPrice: 5850000.00,
    stcgGain: -12500.50,
    ltcgGain: 48000.00
  },
  {
    id: 'eth',
    coin: 'ETH',
    coinName: 'Ethereum',
    logo: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png',
    holdingQty: 4.25,
    avgBuyPrice: 285000.00,
    currentPrice: 260000.00,
    stcgGain: -45000.00,
    ltcgGain: -18000.00
  },
  {
    id: 'sol',
    coin: 'SOL',
    coinName: 'Solana',
    logo: 'https://assets.coingecko.com/coins/images/4128/small/solana.png',
    holdingQty: 45.0,
    avgBuyPrice: 12800.00,
    currentPrice: 14500.00,
    stcgGain: 15400.00,
    ltcgGain: -6800.00
  },
  {
    id: 'ada',
    coin: 'ADA',
    coinName: 'Cardano',
    logo: 'https://assets.coingecko.com/coins/images/975/small/cardano.png',
    holdingQty: 3200.0,
    avgBuyPrice: 42.50,
    currentPrice: 37.80,
    stcgGain: -8200.00,
    ltcgGain: 1400.00
  },
  {
    id: 'dot',
    coin: 'DOT',
    coinName: 'Polkadot',
    logo: 'https://assets.coingecko.com/coins/images/12171/small/polkadot.png',
    holdingQty: 250.0,
    avgBuyPrice: 620.00,
    currentPrice: 580.00,
    stcgGain: -10000.00,
    ltcgGain: -3500.00
  },
  {
    id: 'doge',
    coin: 'DOGE',
    coinName: 'Dogecoin',
    logo: 'https://assets.coingecko.com/coins/images/325/small/dogecoin.png',
    holdingQty: 12000.0,
    avgBuyPrice: 11.80,
    currentPrice: 10.20,
    stcgGain: -19200.00,
    ltcgGain: 5600.00
  },
  {
    id: 'matic',
    coin: 'MATIC',
    coinName: 'Polygon',
    logo: 'https://assets.coingecko.com/coins/images/4713/small/polygon.png',
    holdingQty: 4000.0,
    avgBuyPrice: 78.00,
    currentPrice: 64.00,
    stcgGain: -56000.00,
    ltcgGain: 0.00
  },
  {
    id: 'xrp',
    coin: 'XRP',
    coinName: 'Ripple',
    logo: 'https://assets.coingecko.com/coins/images/44/small/ripple.png',
    holdingQty: 1800.0,
    avgBuyPrice: 48.00,
    currentPrice: 52.50,
    stcgGain: 8100.00,
    ltcgGain: -4200.00
  }
];
