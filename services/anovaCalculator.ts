
import { GroupData, AnovaResults, BasicStats } from '../types';

function calculateBasicStats(groups: GroupData[]): BasicStats {
  const k = groups.length;
  let totalSum = 0;
  let N = 0;
  
  const groupStats = groups.map(group => {
    const sum = group.values.reduce((a, b) => a + b, 0);
    const count = group.values.length;
    totalSum += sum;
    N += count;
    return { name: group.name, mean: sum / count, count };
  });

  const grandMean = totalSum / N;

  return { k, N, groupStats, grandMean };
}

function calculateSSB(groupStats: { mean: number; count: number }[], grandMean: number): number {
  return groupStats.reduce((acc, group) => acc + group.count * Math.pow(group.mean - grandMean, 2), 0);
}

function calculateSSW(groups: GroupData[], groupStats: { name: string; mean: number }[]): number {
  return groups.reduce((totalSSW, group, index) => {
    const groupMean = groupStats[index].mean;
    const groupSSW = group.values.reduce((ssw, value) => ssw + Math.pow(value - groupMean, 2), 0);
    return totalSSW + groupSSW;
  }, 0);
}

export function performAnova(groups: GroupData[]): { anovaResults: AnovaResults; basicStats: BasicStats } {
  const basicStats = calculateBasicStats(groups);
  const { k, N, groupStats, grandMean } = basicStats;

  const ssb = calculateSSB(groupStats, grandMean);
  const ssw = calculateSSW(groups, groupStats);
  const sst = ssb + ssw;

  const dfb = k - 1;
  const dfw = N - k;
  const dft = N - 1;
  
  if (dfw <= 0) {
    throw new Error("Cannot calculate Mean Square Within (MSW) because degrees of freedom within groups is zero or less. Ensure each group has more than one data point.");
  }
  
  const msb = ssb / dfb;
  const msw = ssw / dfw;

  if (msw === 0) {
    throw new Error("Mean Square Within (MSW) is zero, which leads to division by zero for the F-statistic. This can happen if all values within each group are identical.");
  }
  
  const fStat = msb / msw;

  const anovaResults: AnovaResults = { ssb, ssw, sst, dfb, dfw, dft, msb, msw, fStat };
  
  return { anovaResults, basicStats };
}
