import React, { useState } from 'react';
import { Header } from './components/Header';
import { UploadZone } from './components/UploadZone'; // Renamed logically in UI to SearchZone
import { AnalysisReport } from './components/AnalysisReport';
import { analyzeStockTrend } from './services/gemini';
import { StockAnalysis, AnalysisStatus } from './types';
import { Activity, AlertCircle, LineChart } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [analysis, setAnalysis] = useState<StockAnalysis | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSearch = async (symbol: string) => {
    setStatus(AnalysisStatus.ANALYZING);
    setAnalysis(null);
    setErrorMsg(null);

    try {
      const result = await analyzeStockTrend(symbol);
      setAnalysis(result);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "알 수 없는 오류가 발생했습니다.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-emerald-500/30 selection:text-emerald-200">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 rounded-full blur-[120px]" />
      </div>

      <Header />

      <main className="relative max-w-7xl mx-auto px-4 py-12 flex flex-col items-center">
        <div className="text-center mb-12 max-w-3xl">
          <div className="inline-flex items-center justify-center p-2 bg-slate-800/50 rounded-full border border-slate-700 mb-6 backdrop-blur-sm">
             <span className="flex h-2 w-2 relative mr-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
             </span>
             <span className="text-xs font-medium text-slate-300">Gemini 2.5 + Google Live Search</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
            관심 종목의 <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500">
              미래 추세를 예측합니다
            </span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto">
            종목명만 입력하세요. AI가 최신 뉴스, 재무 데이터, 전문가 의견을 실시간으로 검색하여 
            종합적인 투자 리포트를 제공합니다.
          </p>
        </div>

        {/* This component is now the Search Input */}
        <UploadZone 
          onSearch={handleSearch} 
          isAnalyzing={status === AnalysisStatus.ANALYZING} 
        />

        {status === AnalysisStatus.ERROR && (
          <div className="w-full max-w-2xl bg-rose-500/10 border border-rose-500/20 text-rose-200 px-6 py-4 rounded-xl flex items-center animate-pulse mb-8">
            <AlertCircle className="w-5 h-5 mr-3 text-rose-400" />
            {errorMsg}
          </div>
        )}

        {status === AnalysisStatus.ANALYZING && (
          <div className="flex flex-col items-center justify-center py-12 space-y-6">
             <div className="relative">
                <div className="w-16 h-16 border-4 border-slate-700 border-t-emerald-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <LineChart className="w-6 h-6 text-emerald-500" />
                </div>
             </div>
             <div className="flex flex-col items-center space-y-2">
                <p className="text-lg font-medium text-white">시장을 분석하고 있습니다...</p>
                <div className="flex items-center space-x-2 text-slate-400 text-sm font-mono">
                  <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                  <span>SEARCHING LIVE DATA</span>
                </div>
             </div>
          </div>
        )}

        {status === AnalysisStatus.SUCCESS && analysis && (
          <AnalysisReport analysis={analysis} />
        )}

      </main>

      <footer className="w-full border-t border-slate-800/50 mt-12 py-8 bg-slate-900/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} StockVision AI. All rights reserved.</p>
          <p className="mt-2 text-xs opacity-60">
            Powered by Google Gemini API & Google Search Grounding.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;