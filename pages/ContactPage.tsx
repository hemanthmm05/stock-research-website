
import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white mb-6">Contact Our Analysts</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">Direct access to institutional-grade equity research and market intelligence. Reach out to our specialized desk for custom reports or data inquiries.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="bg-white dark:bg-slate-900/50 p-8 sm:p-10 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl dark:shadow-none">
            <h2 className="font-display text-2xl font-bold mb-8 text-slate-900 dark:text-white">Submit an Inquiry</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">First Name</label>
                  <input className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" type="text" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Last Name</label>
                  <input className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" type="text" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Institutional Email</label>
                <input className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" type="email" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Inquiry Type</label>
                <select className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all">
                  <option>Equity Research Inquiry</option>
                  <option>Custom Data Request</option>
                  <option>Press & Media</option>
                  <option>Subscription Support</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Message</label>
                <textarea className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" rows={4}></textarea>
              </div>
              <button className="w-full bg-primary text-white py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:brightness-110 transition-all active:scale-95">Send Message</button>
            </form>
          </div>

          <div className="flex flex-col justify-center space-y-12">
            <div>
              <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white mb-6">Our Global Presence</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8">Strategically located in major financial hubs to provide real-time coverage and expert sentiment across global markets.</p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <span className="material-icons-outlined">location_on</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">New York HQ</h4>
                    <p className="text-sm text-slate-500">1200 Wall Street, Suite 500<br />New York, NY 10005</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <span className="material-icons-outlined">phone</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Direct Line</h4>
                    <p className="text-sm text-slate-500">+1 (212) 555-0198<br />Mon-Fri, 8AM - 6PM EST</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <span className="material-icons-outlined">email</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Analysis Desk</h4>
                    <p className="text-sm text-slate-500">analysts@bullresearch.com<br />general@bullresearch.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider text-xs">Follow Market Insights</h4>
              <div className="flex gap-4">
                <button className="w-10 h-10 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"><span className="material-icons-outlined">public</span></button>
                <button className="w-10 h-10 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"><span className="material-icons-outlined">forum</span></button>
                <button className="w-10 h-10 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"><span className="material-icons-outlined">terminal</span></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
