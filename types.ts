
export interface GroupData {
  id: string;
  name: string;
  rawValues: string;
  values: number[];
}

export interface AnovaResults {
  ssb: number;
  ssw: number;
  sst: number;
  dfb: number;
  dfw: number;
  dft: number;
  msb: number;
  msw: number;
  fStat: number;
}

export interface BasicStats {
  k: number;
  N: number;
  groupStats: {
    name: string;
    mean: number;
    count: number;
  }[];
  grandMean: number;
}
