import React from 'react';
import ReactMarkdown from 'react-markdown';
import { AlertTriangle, TrendingUp, TrendingDown, Minus, ExternalLink, Globe } from 'lucide-react';
import { StockAnalysis } from '../types';

interface AnalysisReportProps {
  analysis: StockAnalysis | null;
}

export const AnalysisReport: React.FC<AnalysisReportProps> = ({ analysis }) => {
  if (!analysis) return null;

  const renderTrendIcon = () => {
    switch (analysis.trend) {
      case 'UP':
        return <TrendingUp className="w-8 h-8 text-emerald-400" />;
      case 'DOWN':
        return <TrendingDown className="w-8 h-8 text-rose-400" />;
      default:
        return <Minus className="w-8 h-8 text-slate-400" />;
    }
  };

  const getTrendText = () => {
     switch (analysis.trend) {
      case 'UP': return { text: "상승세 (Bullish)", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" };
      case 'DOWN': return { text: "하락세 (Bearish)", color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20" };
      default: return { text: "중립/횡보 (Neutral)", color: "text-slate-400", bg: "bg-slate-500/10 border-slate-500/20" };
    }
  };

  const trendStyle = getTrendText();

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in-up">
      {/* Trend Summary Card */}
      <div className={`mb-6 p-6 rounded-2xl border flex items-center justify-between ${trendStyle.bg} backdrop-blur-sm`}>
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-slate-900 rounded-full border border-slate-700 shadow-xl">
             {renderTrendIcon()}
          </div>
          <div>
            <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">AI Trend Outlook</h3>
            <p className={`text-2xl font-bold ${trendStyle.color}`}>{trendStyle.text}</p>
          </div>
        </div>
        <div className="text-right hidden sm:block">
          <div className="text-3xl font-bold text-white">{analysis.symbol}</div>
          <div className="text-xs text-slate-400">Real-time Analysis</div>
        </div>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden backdrop-blur-sm shadow-2xl">
        <div className="p-6 border-b border-slate-700 bg-gradient-to-r from-slate-800 to-slate-900 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white flex items-center">
            <Globe className="w-5 h-5 mr-3 text-cyan-400" />
            시장 심층 리포트
          </h2>
          <span className="text-xs font-mono text-slate-500 bg-slate-800 px-2 py-1 rounded border border-slate-700 flex items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
            LIVE DATA CONNECTED
          </span>
        </div>
        
        <div className="p-8 text-slate-300 leading-relaxed space-y-6">
          <div className="prose prose-invert prose-emerald max-w-none 
            prose-headings:text-slate-100 prose-headings:font-bold 
            prose-h1:text-2xl prose-h1:text-emerald-400
            prose-h2:text-xl prose-h2:border-b prose-h2:border-slate-700 prose-h2:pb-2 prose-h2:mt-8
            prose-strong:text-cyan-300 
            prose-li:marker:text-emerald-500
            prose-p:text-slate-300 prose-p:leading-7"
          >
            <ReactMarkdown>{analysis.rawMarkdown}</ReactMarkdown>
          </div>
        </div>

        {/* Sources Section */}
        {analysis.sources && analysis.sources.length > 0 && (
          <div className="bg-slate-900/30 p-6 border-t border-slate-700">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Data Sources (Google Search)</h4>
            <div className="flex flex-wrap gap-2">
              {analysis.sources.map((source, idx) => (
                <a 
                  key={idx}
                  href={source.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-xs text-cyan-400/80 hover:text-cyan-300 bg-cyan-950/30 px-3 py-1.5 rounded-full border border-cyan-900/50 transition-colors"
                >
                  <span className="truncate max-w-[150px]">{source.title || new URL(source.uri).hostname}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 p-4 bg-slate-800/40 border border-slate-700 rounded-xl flex items-start space-x-3">
        <AlertTriangle className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-slate-400">
          <strong className="text-slate-300 block mb-1">투자 유의사항</strong>
          본 분석은 Google Search를 통해 수집된 공개 정보를 바탕으로 Gemini AI가 생성한 것입니다. 
          실시간 데이터의 정확성을 보장하지 않으며, 투자에 대한 법적 책임은 지지 않습니다. 
          실제 거래 전 증권사 HTS/MTS를 통해 정확한 호가와 공시를 확인하시기 바랍니다.
        </div>
      </div>
    </div>
  );
};