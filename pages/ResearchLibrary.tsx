
import React, { useState } from 'react';
import { REPORTS } from '../constants';
import { Sector, ReportType } from '../types';

const SECTORS: Sector[] = ['Technology', 'Financials', 'Healthcare', 'Energy', 'Consumer Discretionary'];
const TYPES: ReportType[] = ['Equity Research', 'Earnings Preview', 'Macro Analysis', 'Technical Deep Dive'];

const ResearchLibrary: React.FC = () => {
  const [selectedSectors, setSelectedSectors] = useState<Sector[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<ReportType[]>([]);
  const [search, setSearch] = useState('');

  const toggleSector = (sector: Sector) => {
    setSelectedSectors(prev => prev.includes(sector) ? prev.filter(s => s !== sector) : [...prev, sector]);
  };

  const toggleType = (type: ReportType) => {
    setSelectedTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
  };

  const filteredReports = REPORTS.filter(r => {
    const matchesSector = selectedSectors.length === 0 || selectedSectors.includes(r.sector);
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(r.type);
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.ticker.toLowerCase().includes(search.toLowerCase());
    return matchesSector && matchesType && matchesSearch;
  });

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-32 flex gap-8">
      <aside className="w-64 flex-shrink-0 hidden lg:block sticky top-32 h-fit">
        <div className="space-y-8">
          <div>
            <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">Report Type</h3>
            <div className="space-y-2">
              {TYPES.map(type => (
                <label key={type} className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={selectedTypes.includes(type)}
                    onChange={() => toggleType(type)}
                    className="rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary bg-transparent"
                  />
                  <span className="text-sm group-hover:text-primary transition-colors">{type}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">Sectors</h3>
            <div className="space-y-2">
              {SECTORS.map(sector => (
                <label key={sector} className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={selectedSectors.includes(sector)}
                    onChange={() => toggleSector(sector)}
                    className="rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary bg-transparent"
                  />
                  <span className="text-sm group-hover:text-primary transition-colors">{sector}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">Upgrade to Pro to unlock real-time analyst price target changes.</p>
            <button className="w-full text-xs font-bold text-primary hover:underline flex items-center gap-1">
              View Pricing Plans
              <span className="material-icons-outlined text-[14px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </aside>

      <section className="flex-1">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-1">Reports Library</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Showing {filteredReports.length} institutional research reports</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <span className="material-icons-outlined text-[20px]">search</span>
              </span>
              <input 
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search symbol or title..."
                className="block w-64 pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-sm focus:ring-primary focus:border-primary"
              />
            </div>
            <select className="text-sm bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none">
              <option>Latest First</option>
              <option>Oldest First</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredReports.map((report) => (
            <div key={report.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-primary/5 transition-all group flex flex-col">
              <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-slate-950">
                <img 
                  alt={report.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100" 
                  src={report.image} 
                />
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold tracking-widest uppercase text-slate-600 dark:text-slate-300">
                  {report.type.split(' ')[0]}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold tracking-widest">{report.ticker}</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">{report.date}</span>
                </div>
                <h2 className="text-lg font-bold leading-snug mb-3 group-hover:text-primary transition-colors line-clamp-2">{report.title}</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-3">{report.excerpt}</p>
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-600 dark:text-slate-300">
                      {report.analystInitials}
                    </div>
                  </div>
                  <button className="flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
                    <span className="material-icons-outlined text-[16px]">visibility</span>
                    Read Full Report
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredReports.length === 0 && (
          <div className="text-center py-20 bg-slate-100 dark:bg-slate-800/30 rounded-3xl">
            <span className="material-icons-outlined text-6xl text-slate-400 mb-4">search_off</span>
            <p className="text-slate-500 font-medium">No reports found matching your criteria.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default ResearchLibrary;
