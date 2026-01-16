
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ResearchLibrary from './pages/ResearchLibrary';
import PricingPage from './pages/PricingPage';
import TeamPage from './pages/TeamPage';
import ContactPage from './pages/ContactPage';
import AIAssistant from './components/AIAssistant';
import { Logo } from './constants';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Analysis', path: '/' },
    { name: 'Research', path: '/research' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Our Team', path: '/team' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-panel py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/"><Logo /></Link>
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`text-sm font-semibold transition-colors hover:text-primary ${location.pathname === link.path ? 'text-primary' : 'text-slate-600 dark:text-slate-300'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-bold hover:text-primary transition-colors">Sign In</button>
            <Link to="/pricing" className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-lg font-bold transition-all shadow-lg shadow-primary/20">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-white dark:bg-background-dark py-16 border-t border-slate-200 dark:border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div>
          <Logo />
          <p className="mt-6 text-slate-500 text-sm leading-relaxed">
            Professional-grade financial research for the digital era. Stay ahead of the curve with Bullseye.
          </p>
          <div className="flex gap-4 mt-6">
            <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-icons-outlined">public</span></button>
            <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-icons-outlined">chat_bubble</span></button>
            <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-icons-outlined">alternate_email</span></button>
          </div>
        </div>
        <div>
          <h4 className="font-bold dark:text-white mb-6 uppercase text-xs tracking-widest text-slate-400">Research</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link to="/research" className="hover:text-primary transition-colors">Equity Research</Link></li>
            <li><Link to="/research" className="hover:text-primary transition-colors">Macro Outlook</Link></li>
            <li><Link to="/research" className="hover:text-primary transition-colors">Crypto Analysis</Link></li>
            <li><Link to="/research" className="hover:text-primary transition-colors">Daily Report</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold dark:text-white mb-6 uppercase text-xs tracking-widest text-slate-400">Company</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link to="/team" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link to="/team" className="hover:text-primary transition-colors">Our Team</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Careers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold dark:text-white mb-6 uppercase text-xs tracking-widest text-slate-400">Legal</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Disclaimer</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Compliance</a></li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center">
        <p className="text-slate-500 text-[10px] uppercase tracking-[0.2em]">
          © 2024 Bullseye Research Inc. All rights reserved. Financial markets involve significant risk. Past performance is not indicative of future results.
        </p>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/research" element={<ResearchLibrary />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <AIAssistant />
      </div>
    </Router>
  );
};

export default App;
