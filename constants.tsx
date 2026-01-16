
import React from 'react';
import { StockTicker, Report, Analyst } from './types';

export const TICKERS: StockTicker[] = [
  { symbol: 'AAPL', price: '189.43', change: '+1.24%', isPositive: true },
  { symbol: 'TSLA', price: '175.22', change: '-0.82%', isPositive: false },
  { symbol: 'NVDA', price: '894.52', change: '+4.15%', isPositive: true },
  { symbol: 'MSFT', price: '425.10', change: '+0.44%', isPositive: true },
  { symbol: 'AMZN', price: '178.50', change: '-0.12%', isPositive: false },
  { symbol: 'BTC/USD', price: '68,432', change: '+2.55%', isPositive: true },
  { symbol: 'GOLD', price: '2,341', change: '+0.15%', isPositive: true },
];

export const REPORTS: Report[] = [
  {
    id: '1',
    title: "Nvidia: The GPU Moat and AI Sovereignty",
    ticker: 'NVDA',
    date: 'OCT 24, 2023',
    readTime: '8 MIN READ',
    excerpt: "In-depth analysis of Jensen Huang's vision for sovereign AI and how Blackwell architecture impacts near-term margins.",
    type: 'Equity Research',
    sector: 'Technology',
    image: 'https://picsum.photos/seed/nvda/600/400',
    analystInitials: 'JP'
  },
  {
    id: '2',
    title: "The Soft Landing Narrative: 2024 Outlook",
    ticker: 'ECON',
    date: 'OCT 23, 2023',
    readTime: '12 MIN READ',
    excerpt: "Evaluating CPI trends, Fed rate paths, and the impact of sustained higher yields on the consumer discretionary sector.",
    type: 'Macro Analysis',
    sector: 'Financials',
    image: 'https://picsum.photos/seed/macro/600/400',
    analystInitials: 'MS'
  },
  {
    id: '3',
    title: "Apple (AAPL): Testing Critical Support Levels",
    ticker: 'AAPL',
    date: 'OCT 22, 2023',
    readTime: '6 MIN READ',
    excerpt: "A technical breakdown of the 200-day moving average and relative strength indicators ahead of the quarterly release.",
    type: 'Technical Deep Dive',
    sector: 'Technology',
    image: 'https://picsum.photos/seed/aapl/600/400',
    analystInitials: 'GS'
  },
  {
    id: '4',
    title: "ExxonMobil: Q3 Earnings & Capital Allocation",
    ticker: 'XOM',
    date: 'OCT 21, 2023',
    readTime: '7 MIN READ',
    excerpt: "Assessing the impact of rising Brent crude prices on free cash flow generation and potential share buyback expansion.",
    type: 'Earnings Preview',
    sector: 'Energy',
    image: 'https://picsum.photos/seed/energy/600/400',
    analystInitials: 'HS'
  },
  {
    id: '5',
    title: "Tesla: Margin Compression or Market Share Play?",
    ticker: 'TSLA',
    date: 'OCT 20, 2023',
    readTime: '9 MIN READ',
    excerpt: "Evaluating the long-term trade-offs of the aggressive price-cutting strategy in China and the ramp of CyberTruck.",
    type: 'Equity Research',
    sector: 'Consumer Discretionary',
    image: 'https://picsum.photos/seed/tsla/600/400',
    analystInitials: 'BW'
  },
  {
    id: '6',
    title: "Safe Haven Assets in a Volatile Geopolitical Landscape",
    ticker: 'GOLD',
    date: 'OCT 19, 2023',
    readTime: '5 MIN READ',
    excerpt: "Why Gold remains the primary hedge as global tensions rise and central banks diversify reserves away from USD.",
    type: 'Macro Analysis',
    sector: 'Financials',
    image: 'https://picsum.photos/seed/gold/600/400',
    analystInitials: 'RB'
  }
];

export const ANALYSTS: Analyst[] = [
  {
    id: '1',
    name: 'Marcus Sterling, CFA',
    role: 'Head of Equity Research',
    quote: '"Markets are inefficient in the short term, but fundamental truth always prevails in the long run."',
    image: 'https://picsum.photos/seed/marcus/400/500'
  },
  {
    id: '2',
    name: 'Elena Rodriguez',
    role: 'SVP, Technology & Growth',
    quote: '"Focusing on the \'moat\' – finding companies with unassailable competitive advantages."',
    image: 'https://picsum.photos/seed/elena/400/500'
  },
  {
    id: '3',
    name: 'David Chen, PhD',
    role: 'Chief Quantitative Strategist',
    quote: '"The numbers don\'t lie, but they also don\'t tell the whole story without context."',
    image: 'https://picsum.photos/seed/david/400/500'
  },
  {
    id: '4',
    name: 'Sarah Jenkins',
    role: 'Director, Macro Strategy',
    quote: '"Connecting the geopolitical dots to understand local market movements."',
    image: 'https://picsum.photos/seed/sarah/400/500'
  }
];

export const Logo = () => (
  <div className="flex items-center gap-3">
    <div className="bg-primary rounded-lg p-1">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
        <path d="M12 2L3 7L12 12L21 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 17L12 22L21 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 12L12 17L21 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <span className="font-display text-xl font-extrabold tracking-tight dark:text-white uppercase italic">
      Bullseye<span className="text-primary italic-none">Research</span>
    </span>
  </div>
);
