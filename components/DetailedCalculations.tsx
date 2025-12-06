
import React from 'react';
import { BasicStats, AnovaResults } from '../types';

interface DetailedCalculationsProps {
  stats: BasicStats | null;
  results: AnovaResults | null;
  isLoading: boolean;
}

const Value: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="bg-slate-700 text-cyan-300 font-mono py-0.5 px-2 rounded-md text-sm">
    {children}
  </span>
);

const SkeletonLine: React.FC<{ width?: string }> = ({ width = 'w-full' }) => (
    <div className={`h-4 bg-slate-700 rounded animate-pulse ${width}`}></div>
);

const DetailedCalculations: React.FC<DetailedCalculationsProps> = ({ stats, results, isLoading }) => {
  if (!stats && !results && !isLoading) {
    return (
        <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 sticky top-8">
            <h2 className="text-xl font-semibold text-white mb-4 border-b border-slate-700 pb-3">Detailed Calculations</h2>
            <p className="text-slate-400 text-center py-8">Calculation details will be shown here.</p>
        </div>
    );
  }
  
  return (
    <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 sticky top-8">
      <h2 className="text-xl font-semibold text-white mb-4 border-b border-slate-700 pb-3">Detailed Calculations</h2>
      <div className="space-y-6 text-slate-300">
        
        {isLoading && !stats ? (
             <div className="space-y-3">
                <SkeletonLine width="w-1/2" />
                <SkeletonLine width="w-3/4" />
                <SkeletonLine width="w-full" />
                <SkeletonLine width="w-5/6" />
            </div>
        ) : stats && (
          <div>
            <h3 className="font-semibold text-white mb-2">1. Basic Statistics</h3>
            <ul className="space-y-1 text-sm list-disc list-inside">
              <li>Number of groups (k): <Value>{stats.k}</Value></li>
              <li>Total observations (N): <Value>{stats.N}</Value></li>
              {stats.groupStats.map(gs => (
                <li key={gs.name}>Mean for '{gs.name}': <Value>{gs.mean.toFixed(3)}</Value></li>
              ))}
              <li>Grand Mean (x̄): <Value>{stats.grandMean.toFixed(3)}</Value></li>
            </ul>
          </div>
        )}

        {isLoading && !results ? (
            <div className="space-y-3">
                <SkeletonLine width="w-1/2" />
                <SkeletonLine width="w-3/4" />
                <SkeletonLine width="w-full" />
            </div>
        ) : results && (
          <>
            <div>
              <h3 className="font-semibold text-white mb-2">2. Sum of Squares (SS)</h3>
              <ul className="space-y-1 text-sm list-disc list-inside">
                <li>Between Groups (SSB): <Value>{results.ssb.toFixed(3)}</Value></li>
                <li>Within Groups (SSW): <Value>{results.ssw.toFixed(3)}</Value></li>
                <li>Total (SST): <Value>{results.sst.toFixed(3)}</Value></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-2">3. Degrees of Freedom (df)</h3>
              <ul className="space-y-1 text-sm list-disc list-inside">
                <li>Between Groups (df_b): <Value>{results.dfb}</Value> <span className="text-slate-500 ml-2">Formula: k - 1</span></li>
                <li>Within Groups (df_w): <Value>{results.dfw}</Value> <span className="text-slate-500 ml-2">Formula: N - k</span></li>
                <li>Total (df_t): <Value>{results.dft}</Value> <span className="text-slate-500 ml-2">Formula: N - 1</span></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-2">4. Mean Squares (MS)</h3>
              <ul className="space-y-1 text-sm list-disc list-inside">
                <li>Between Groups (MSB): <Value>{results.msb.toFixed(3)}</Value> <span className="text-slate-500 ml-2">Formula: SSB / df_b</span></li>
                <li>Within Groups (MSW): <Value>{results.msw.toFixed(3)}</Value> <span className="text-slate-500 ml-2">Formula: SSW / df_w</span></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">5. F-Statistic</h3>
               <ul className="space-y-1 text-sm list-disc list-inside">
                <li>F = <Value>{results.fStat.toFixed(3)}</Value> <span className="text-slate-500 ml-2">Formula: MSB / MSW</span></li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DetailedCalculations;
