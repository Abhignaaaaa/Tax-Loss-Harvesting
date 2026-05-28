import type { Holding, CapitalGains } from '../types';
import { holdingsData } from '../data/holdings';
import { capitalGainsData } from '../data/capitalGains';

// Simulator configurations
const LATENCY_MS = 1000;

// Track request counts to simulate mock transient errors (every 5th request fails)
let holdingsRequestCount = 0;
let gainsRequestCount = 0;

/**
 * Fetches mock holdings list with simulated network delay.
 * Every 5th request will reject to showcase and verify the UI's error states and retry buttons.
 */
export const fetchHoldings = (forceError = false): Promise<Holding[]> => {
  return new Promise((resolve, reject) => {
    holdingsRequestCount++;
    setTimeout(() => {
      // Simulate network error on every 5th call or if forced
      if (forceError || (holdingsRequestCount % 5 === 0)) {
        reject(new Error('Network error: Failed to fetch user holdings portfolio data. Please try again.'));
      } else {
        resolve(JSON.parse(JSON.stringify(holdingsData))); // deep copy
      }
    }, LATENCY_MS);
  });
};

/**
 * Fetches mock capital gains numbers with simulated network delay.
 * Every 5th request will reject to showcase and verify the UI's error states.
 */
export const fetchCapitalGains = (forceError = false): Promise<CapitalGains> => {
  return new Promise((resolve, reject) => {
    gainsRequestCount++;
    setTimeout(() => {
      // Simulate network error on every 5th call or if forced
      if (forceError || (gainsRequestCount % 5 === 0)) {
        reject(new Error('Network error: Failed to load capital gains records. Please try again.'));
      } else {
        resolve(JSON.parse(JSON.stringify(capitalGainsData))); // deep copy
      }
    }, LATENCY_MS);
  });
};
