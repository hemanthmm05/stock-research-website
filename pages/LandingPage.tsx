
import React from 'react';
import MarketChart from '../components/MarketChart';
import TickerTape from '../components/TickerTape';
import { REPORTS } from '../constants';

const LandingPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold tracking-wide uppercase">
              <span className="material-icons-outlined text-sm">trending_up</span>
              Institutional Grade Insights
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-extrabold leading-[1.1] dark:text-white">
              Precision <span className="text-primary italic">Intelligence</span> For The Modern Bull.
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
              Navigate the complexity of global markets with real-time analytics, proprietary research, and pre-market strategies that give you the edge before the opening bell.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-primary/30">
                Get Daily Pre-Market Report
                <span className="material-icons-outlined">arrow_forward</span>
              </button>
              <button className="flex items-center justify-center gap-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-xl font-bold text-lg transition-all">
                View Live Charts
              </button>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                <img src="https://picsum.photos/seed/u1/40/40" className="w-10 h-10 rounded-full border-2 border-background-dark" alt="User" />
                <img src="https://picsum.photos/seed/u2/40/40" className="w-10 h-10 rounded-full border-2 border-background-dark" alt="User" />
                <img src="https://picsum.photos/seed/u3/40/40" className="w-10 h-10 rounded-full border-2 border-background-dark" alt="User" />
              </div>
              <p className="text-sm dark:text-slate-500"><span className="font-bold dark:text-white">12,400+</span> traders active this hour</p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 bg-primary/20 blur-[100px] rounded-full"></div>
            <MarketChart />
          </div>
        </div>
      </div>

      <TickerTape />

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-display font-extrabold dark:text-white">Market Intelligence</h2>
              <p className="text-slate-600 dark:text-slate-400">Fresh insights from our floor desk analysts.</p>
            </div>
            <button className="flex items-center gap-2 text-primary font-bold border-b-2 border-primary pb-1 hover:text-primary-hover transition-colors">
              VIEW ALL NEWS
            </button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {REPORTS.slice(0, 3).map((report) => (
              <div key={report.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-video">
                  <img 
                    alt={report.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    src={report.image} 
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    {report.type}
                  </div>
                </div>
                <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">
                  {report.date} • {report.readTime}
                </p>
                <h3 className="text-xl font-bold dark:text-white group-hover:text-primary transition-colors leading-tight mb-3">
                  {report.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2">
                  {report.excerpt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[3rem] p-8 md:p-16 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
              <span className="material-icons-outlined text-[300px] text-primary translate-x-1/4 translate-y-1/4">trending_up</span>
            </div>
            <div className="max-w-2xl relative z-10">
              <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mb-6">The Daily Bull Report</h2>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed">
                Every morning at 8:00 AM EST, we deliver the most critical market levels, analyst upgrades, and macroeconomic triggers straight to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  className="flex-1 bg-slate-950/50 border-slate-700 rounded-xl px-6 py-4 text-white focus:ring-primary focus:border-primary" 
                  placeholder="Enter your email" 
                  type="email"
                />
                <button className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-extrabold transition-all shadow-lg shadow-primary/20">
                  SUBSCRIBE NOW
                </button>
              </div>
              <p className="mt-6 text-slate-500 text-sm italic">Join 50k+ institutional and retail traders. No spam, ever.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
