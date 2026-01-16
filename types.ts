
export type Sector = 'Technology' | 'Financials' | 'Healthcare' | 'Energy' | 'Consumer Discretionary';
export type ReportType = 'Equity Research' | 'Earnings Preview' | 'Macro Analysis' | 'Technical Deep Dive';

export interface StockTicker {
  symbol: string;
  price: string;
  change: string;
  isPositive: boolean;
}

export interface Report {
  id: string;
  title: string;
  ticker: string;
  date: string;
  readTime: string;
  excerpt: string;
  type: ReportType;
  sector: Sector;
  image: string;
  analystInitials: string;
}

export interface Analyst {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
