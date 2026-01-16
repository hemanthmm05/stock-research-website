
import React from 'react';
import { TICKERS } from '../constants';

const TickerTape: React.FC = () => {
  return (
    <div className="py-6 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 overflow-hidden">
      <div className="ticker-animate flex gap-12 items-center px-4">
        {[...TICKERS, ...TICKERS].map((ticker, idx) => (
          <div key={`${ticker.symbol}-${idx}`} className="flex items-center gap-3">
            <span className="font-bold dark:text-white">{ticker.symbol}</span>
            <span className={ticker.isPositive ? 'text-emerald-400' : 'text-rose-400'}>
              {ticker.price} ({ticker.change})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TickerTape;
