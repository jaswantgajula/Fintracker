export const formatCurrency = (amount, currencyCode = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currencyCode,
    maximumFractionDigits: 0
  }).format(amount);
};

export const useCurrency = () => {
  return {
    formatCurrency
  };
};
