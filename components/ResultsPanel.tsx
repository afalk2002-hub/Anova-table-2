
import React from 'react';
import { AnovaResults } from '../types';

interface ResultsPanelProps {
  results: AnovaResults | null;
  interpretation: string;
  isLoading: boolean;
}

const Shimmer: React.FC = () => (
    <div className="animate-pulse flex space-x-4">
        <div className="flex-1 space-y-4 py-1">
            <div className="h-4 bg-slate-700 rounded w-3/4"></div>
            <div className="space-y-2">
                <div className="h-4 bg-slate-700 rounded"></div>
                <div className="h-4 bg-slate-700 rounded w-5/6"></div>
            </div>
        </div>
    </div>
);


const ResultsPanel: React.FC<ResultsPanelProps> = ({ results, interpretation, isLoading }) => {
  if (!results && !isLoading) {
    return (
      <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 text-center">
        <p className="text-slate-400">Enter your data and click "Calculate" to see the results.</p>
      </div>
    );
  }
  
  const tableData = results ? [
    { source: 'Between Groups', ss: results.ssb, df: results.dfb, ms: results.msb, f: results.fStat },
    { source: 'Within Groups', ss: results.ssw, df: results.dfw, ms: results.msw, f: null },
    { source: 'Total', ss: results.sst, df: results.dft, ms: null, f: null },
  ] : [];

  return (
    <section className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
      <h2 className="text-xl font-semibold text-white mb-4 border-b border-slate-700 pb-3">2. Results</h2>
      
      <h3 className="text-lg font-medium text-white mb-3">ANOVA Summary Table</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-600">
              <th className="p-3 text-sm font-semibold text-slate-300">Source of Variation</th>
              <th className="p-3 text-sm font-semibold text-slate-300">SS (Sum of Squares)</th>
              <th className="p-3 text-sm font-semibold text-slate-300">df (Degrees of Freedom)</th>
              <th className="p-3 text-sm font-semibold text-slate-300">MS (Mean Square)</th>
              <th className="p-3 text-sm font-semibold text-slate-300">F-statistic</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && !results ? (
              [...Array(3)].map((_, i) => (
                <tr key={i} className="border-b border-slate-700/50">
                  <td className="p-3"><div className="h-4 bg-slate-700 rounded animate-pulse w-3/4"></div></td>
                  <td className="p-3"><div className="h-4 bg-slate-700 rounded animate-pulse w-1/2"></div></td>
                  <td className="p-3"><div className="h-4 bg-slate-700 rounded animate-pulse w-1/4"></div></td>
                  <td className="p-3"><div className="h-4 bg-slate-700 rounded animate-pulse w-1/2"></div></td>
                  <td className="p-3"><div className="h-4 bg-slate-700 rounded animate-pulse w-1/2"></div></td>
                </tr>
              ))
            ) : (
              tableData.map((row) => (
                <tr key={row.source} className="border-b border-slate-700/50 last:border-b-0">
                  <td className="p-3 font-medium">{row.source}</td>
                  <td className="p-3">{row.ss.toFixed(3)}</td>
                  <td className="p-3">{row.df}</td>
                  <td className="p-3">{row.ms?.toFixed(3) ?? '—'}</td>
                  <td className="p-3">{row.f?.toFixed(3) ?? '—'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-medium text-white mb-3">Interpretation</h3>
        <div className="bg-slate-900/50 border border-slate-700/50 p-4 rounded-md text-slate-300 prose prose-invert prose-p:my-2">
            {isLoading ? <Shimmer /> : <p>{interpretation || 'Interpretation will appear here...'}</p>}
        </div>
      </div>
    </section>
  );
};

export default ResultsPanel;
