import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Currency {
  code: string;
  symbol: string;
  label: string;
  flag: string;
  rate: number; // rate relative to EUR (EUR = 1)
}

export const currencies: Currency[] = [
  { code: 'EUR', symbol: '€', label: 'Euro', flag: '🇪🇺', rate: 1 },
  { code: 'USD', symbol: '$', label: 'Dollar US', flag: '🇺🇸', rate: 1.08 },
  { code: 'GBP', symbol: '£', label: 'Livre Sterling', flag: '🇬🇧', rate: 0.86 },
  { code: 'CHF', symbol: 'CHF', label: 'Franc Suisse', flag: '🇨🇭', rate: 0.95 },
  { code: 'CAD', symbol: 'CA$', label: 'Dollar Canadien', flag: '🇨🇦', rate: 1.48 },
  { code: 'JPY', symbol: '¥', label: 'Yen Japonais', flag: '🇯🇵', rate: 162.5 },
  { code: 'MAD', symbol: 'DH', label: 'Dirham Marocain', flag: '🇲🇦', rate: 10.85 },
  { code: 'XOF', symbol: 'CFA', label: 'Franc CFA', flag: '🌍', rate: 655.96 },
];

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatPrice: (amountInEur: number) => string;
  convertFromEur: (amountInEur: number) => number;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currency, setCurrency] = useState<Currency>(currencies[0]);

  const convertFromEur = (amountInEur: number): number => {
    return amountInEur * currency.rate;
  };

  const formatPrice = (amountInEur: number): string => {
    const converted = convertFromEur(amountInEur);
    const formatted = new Intl.NumberFormat('fr-FR', {
      maximumFractionDigits: currency.code === 'JPY' ? 0 : 0,
    }).format(converted);
    return `${formatted} ${currency.symbol}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice, convertFromEur }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
