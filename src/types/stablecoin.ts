export interface Stablecoin {
  id: string;
  name: string;
  symbol: string;
  pegType: string;
  pegMechanism: string;
  circulating: number;
  circulatingPrevDay: number;
  price: number | null;
  chains: string[];
}
