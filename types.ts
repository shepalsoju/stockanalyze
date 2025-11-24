export interface StockAnalysis {
  symbol: string;
  currentPrice?: string;
  trend: 'UP' | 'DOWN' | 'NEUTRAL';
  rawMarkdown: string;
  sources?: Array<{
    uri: string;
    title: string;
  }>;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}