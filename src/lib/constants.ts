export const DEFILLAMA_BASE = "https://api.llama.fi";
export const DEFILLAMA_YIELDS = "https://yields.llama.fi";
export const DEFILLAMA_STABLES = "https://stablecoins.llama.fi";

export const CHAIN_COLORS: Record<string, string> = {
  Ethereum: "#627eea",
  BSC: "#f3ba2f",
  "BNB Chain": "#f3ba2f",
  Polygon: "#8247e5",
  Arbitrum: "#28a0f0",
  Optimism: "#ff0420",
  Avalanche: "#e84142",
  Solana: "#9945ff",
  Base: "#0052ff",
  Tron: "#ef0027",
  Fantom: "#1969ff",
  Cronos: "#002d74",
  Celo: "#35d07f",
  Gnosis: "#48a9a6",
  Aurora: "#70d44b",
  Moonbeam: "#53cbc8",
  Moonriver: "#f2a007",
  Harmony: "#00aee9",
  Klaytn: "#ff6c00",
  Metis: "#00d8d5",
};

export const CHAIN_EMOJIS: Record<string, string> = {
  Ethereum: "⟠",
  BSC: "⬡",
  "BNB Chain": "⬡",
  Polygon: "⬟",
  Arbitrum: "🔵",
  Optimism: "🔴",
  Avalanche: "🔺",
  Solana: "◎",
  Base: "🔷",
  Tron: "💎",
  Fantom: "👻",
};

export const PROTOCOL_CATEGORIES: Record<string, { label: string; description: string }> = {
  Dexes: { label: "Decentralized Exchange", description: "Trade crypto directly, no middleman needed" },
  Lending: { label: "Lending & Borrowing", description: "Earn interest by lending, or borrow using collateral" },
  Yield: { label: "Yield Farming", description: "Earn extra rewards by providing liquidity" },
  Bridge: { label: "Cross-Chain Bridge", description: "Move assets between different blockchains" },
  CDP: { label: "Stablecoin Minter", description: "Mint stablecoins using crypto as collateral" },
  "Liquid Staking": { label: "Liquid Staking", description: "Stake crypto and stay liquid — earn rewards while keeping your tokens usable" },
  Derivatives: { label: "Derivatives", description: "Trade futures, options, and other financial contracts" },
  Insurance: { label: "Insurance", description: "Protect against smart contract failures and hacks" },
  RWA: { label: "Real-World Assets", description: "Tokenized real-world assets like bonds and real estate" },
  "Algo-Stables": { label: "Algorithmic Stablecoin", description: "Stablecoins maintained by algorithms — higher risk" },
  Options: { label: "Options", description: "Trade the right (but not obligation) to buy/sell at a set price" },
  Synthetics: { label: "Synthetic Assets", description: "Track real-world asset prices using blockchain" },
};

export const REVALIDATE_PROTOCOLS = 300;  // 5 min
export const REVALIDATE_YIELDS = 300;
export const REVALIDATE_CHAINS = 300;
export const REVALIDATE_TVL = 3600;       // 1 hour
