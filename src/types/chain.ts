export interface Chain {
  name: string;
  tvl: number;
  tokenSymbol: string;
  cmcId: string | null;
  geckoId: string | null;
  change1d: number | null;
  change7d: number | null;
  protocols?: number;
}

export interface ChainTvlPoint {
  date: number; // unix timestamp
  tvl: number;
}

export interface ChainHistory {
  name: string;
  history: ChainTvlPoint[];
}

export interface GlobalTvlPoint {
  date: number;
  tvl: number;
}
