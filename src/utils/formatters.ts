/**
 * Formats a numeric value into a standard Indian Rupees (INR) currency format.
 */
export const formatCurrency = (value: number): string => {
  const isNegative = value < 0;
  const absValue = Math.abs(value);
  
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  
  const formatted = formatter.format(absValue);
  return isNegative ? `-${formatted}` : formatted;
};

/**
 * Calculates net gain by subtracting losses from profits.
 */
export const calculateNetGain = (profits: number, losses: number): number => {
  return profits - losses;
};

/**
 * Calculates harvested gains (tax savings) as the difference between pre-harvest and post-harvest net gains.
 */
export const calculateHarvestedGains = (preGains: number, postGains: number): number => {
  const savings = preGains - postGains;
  return savings > 0 ? savings : 0;
};
