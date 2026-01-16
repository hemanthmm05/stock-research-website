
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: '9AM', val: 40 },
  { name: '10AM', val: 55 },
  { name: '11AM', val: 45 },
  { name: '12PM', val: 70 },
  { name: '1PM', val: 65 },
  { name: '2PM', val: 85 },
  { name: '3PM', val: 75 },
  { name: '4PM', val: 95 },
];

const MarketChart: React.FC = () => {
  return (
    <div className="glass-panel rounded-3xl p-6 relative h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-xl dark:text-white">Market Overview</h3>
        <span className="text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">MARKET OPEN</span>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
          <p className="text-xs text-slate-400 mb-1 font-semibold uppercase">S&P 500</p>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold dark:text-white tracking-tight">5,137.08</span>
            <span className="text-xs text-emerald-400 font-bold flex items-center mb-1">+0.85%</span>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
          <p className="text-xs text-slate-400 mb-1 font-semibold uppercase">NASDAQ</p>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold dark:text-white tracking-tight">16,274.94</span>
            <span className="text-xs text-emerald-400 font-bold flex items-center mb-1">+1.14%</span>
          </div>
        </div>
      </div>

      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <Tooltip 
              cursor={{fill: 'rgba(255,255,255,0.05)'}}
              contentStyle={{backgroundColor: '#0F172A', border: 'none', borderRadius: '8px', color: '#fff'}}
            />
            <Bar dataKey="val" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={index === data.length - 1 ? '#D97706' : '#D9770644'} 
                  className={index === data.length - 1 ? 'filter drop-shadow-[0_0_8px_rgba(217,119,6,0.6)]' : ''}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-between items-center pt-4">
        <div className="flex gap-4">
          <span className="text-xs font-bold text-slate-500">1H</span>
          <span className="text-xs font-bold dark:text-white border-b-2 border-primary">1D</span>
          <span className="text-xs font-bold text-slate-500">1W</span>
          <span className="text-xs font-bold text-slate-500">1M</span>
        </div>
        <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline transition-all">
          FULL ANALYSIS <span className="material-icons-outlined text-xs">launch</span>
        </button>
      </div>
    </div>
  );
};

export default MarketChart;
