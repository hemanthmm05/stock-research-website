
import React from 'react';

const PricingPage: React.FC = () => {
  return (
    <div className="py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Choose Your Edge</span>
          <h2 className="font-display text-5xl font-extrabold mt-3 dark:text-white">Research Tiers</h2>
          <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
            Get the data and analysis you need to navigate any market regime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {/* Standard */}
          <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 flex flex-col shadow-xl">
            <h4 className="font-bold text-lg mb-2">Standard</h4>
            <div className="flex items-baseline mb-8">
              <span className="text-4xl font-extrabold">$49</span>
              <span className="text-slate-500 ml-2">/month</span>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <span className="material-icons-round text-emerald-500 text-sm">check_circle</span> Weekly Market Pulse
              </li>
              <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <span className="material-icons-round text-emerald-500 text-sm">check_circle</span> Daily Technical Levels
              </li>
              <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <span className="material-icons-round text-emerald-500 text-sm">check_circle</span> Access to Community
              </li>
              <li className="flex items-center gap-3 text-slate-400 line-through">
                <span className="material-icons-round text-slate-300 dark:text-slate-700 text-sm">cancel</span> Deep Dive Reports
              </li>
            </ul>
            <button className="w-full py-4 rounded-2xl border-2 border-slate-200 dark:border-slate-800 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Start Free Trial
            </button>
          </div>

          {/* Alpha Pro */}
          <div className="relative bg-slate-900 dark:bg-slate-900 p-10 rounded-[2.5rem] border-2 border-primary flex flex-col shadow-2xl scale-105 z-10 text-white">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
              Most Popular
            </div>
            <h4 className="font-bold text-lg mb-2">Alpha Pro</h4>
            <div className="flex items-baseline mb-8 text-white">
              <span className="text-4xl font-extrabold">$149</span>
              <span className="text-slate-400 ml-2">/month</span>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center gap-3">
                <span className="material-icons-round text-primary text-sm">stars</span> 2 Deep Dives Per Month
              </li>
              <li className="flex items-center gap-3">
                <span className="material-icons-round text-primary text-sm">stars</span> Real-time Trade Alerts
              </li>
              <li className="flex items-center gap-3">
                <span className="material-icons-round text-primary text-sm">stars</span> Model Portfolio Access
              </li>
              <li className="flex items-center gap-3">
                <span className="material-icons-round text-primary text-sm">stars</span> Strategy Webinars
              </li>
              <li className="flex items-center gap-3">
                <span className="material-icons-round text-primary text-sm">stars</span> AI Analyst (Unlimited)
              </li>
            </ul>
            <button className="w-full py-4 rounded-2xl bg-primary text-white font-bold hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
              Get Alpha Access
            </button>
          </div>

          {/* Institutional */}
          <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 flex flex-col shadow-xl">
            <h4 className="font-bold text-lg mb-2">Institutional</h4>
            <div className="flex items-baseline mb-8">
              <span className="text-4xl font-extrabold">$499</span>
              <span className="text-slate-500 ml-2">/month</span>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <span className="material-icons-round text-emerald-500 text-sm">check_circle</span> Everything in Pro
              </li>
              <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <span className="material-icons-round text-emerald-500 text-sm">check_circle</span> 1-on-1 Reviews
              </li>
              <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <span className="material-icons-round text-emerald-500 text-sm">check_circle</span> Custom Data API
              </li>
              <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <span className="material-icons-round text-emerald-500 text-sm">check_circle</span> Priority Support
              </li>
            </ul>
            <button className="w-full py-4 rounded-2xl border-2 border-slate-200 dark:border-slate-800 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
