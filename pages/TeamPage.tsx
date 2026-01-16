
import React from 'react';
import { ANALYSTS } from '../constants';

const TeamPage: React.FC = () => {
  return (
    <div className="py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">Our Experts</h2>
          <h3 className="text-5xl font-display font-bold text-slate-900 dark:text-white mb-6">Meet the Lead Analysts</h3>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Our team brings together decades of experience from Wall Street's top-tier investment banks and private equity firms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ANALYSTS.map(analyst => (
            <div key={analyst.id} className="group">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 relative bg-slate-200 dark:bg-slate-800">
                <img 
                  alt={analyst.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  src={analyst.image} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="flex gap-4">
                    <a className="text-white hover:text-primary transition-colors" href="#"><span className="material-icons-outlined">share</span></a>
                    <a className="text-white hover:text-primary transition-colors" href="#"><span className="material-icons-outlined">mail</span></a>
                  </div>
                </div>
              </div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">{analyst.name}</h4>
              <p className="text-primary text-sm font-medium mb-3">{analyst.role}</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed italic">
                {analyst.quote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
