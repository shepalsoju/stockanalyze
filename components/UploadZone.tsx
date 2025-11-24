import React, { useState } from 'react';
import { Search, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';

interface SearchZoneProps {
  onSearch: (symbol: string) => void;
  isAnalyzing: boolean;
}

export const UploadZone: React.FC<SearchZoneProps> = ({ onSearch, isAnalyzing }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isAnalyzing) {
      onSearch(query.trim());
    }
  };

  const suggestions = ["삼성전자", "TSLA", "NVIDIA", "Bitcoin", "Apple"];

  return (
    <div className="w-full max-w-2xl mx-auto mb-10">
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 p-8 rounded-3xl shadow-2xl">
        <form onSubmit={handleSubmit} className="relative mb-6">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className={`w-5 h-5 transition-colors ${isAnalyzing ? 'text-emerald-400 animate-pulse' : 'text-slate-400 group-focus-within:text-emerald-400'}`} />
            </div>
            <input
              type="text"
              className="w-full bg-slate-900/80 text-white pl-12 pr-32 py-4 rounded-xl border border-slate-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all outline-none text-lg placeholder:text-slate-500"
              placeholder="종목명 또는 심볼 입력 (예: 삼성전자, TSLA)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={isAnalyzing}
            />
            <button
              type="submit"
              disabled={!query.trim() || isAnalyzing}
              className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white px-6 rounded-lg font-medium transition-all shadow-lg shadow-emerald-900/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {isAnalyzing ? (
                <Sparkles className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>분석</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-slate-400">
          <span className="flex items-center text-slate-500 mr-2">
            <TrendingUp className="w-3 h-3 mr-1" />
            인기 검색:
          </span>
          {suggestions.map((item) => (
            <button
              key={item}
              onClick={() => {
                setQuery(item);
                if (!isAnalyzing) onSearch(item);
              }}
              disabled={isAnalyzing}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-full transition-colors hover:text-emerald-400 hover:border-emerald-500/30"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};