export interface GlossaryEntry {
  term: string;
  abbr?: string;
  oneLiner: string;
  fullExplanation: string;
  analogy?: string;
  riskNote?: string;
  category: "basic" | "advanced" | "risk";
}

export const GLOSSARY: Record<string, GlossaryEntry> = {
  defi: {
    term: "Decentralized Finance",
    abbr: "DeFi",
    oneLiner: "Financial services (banking, lending, trading) that run on blockchain without banks.",
    fullExplanation: "DeFi is a catch-all term for financial applications built on blockchains. Instead of a bank or broker holding your money, smart contracts (self-executing programs) handle it automatically. You keep control of your funds at all times — no one can freeze your account.",
    analogy: "Like replacing your bank, broker, and insurance company with a vending machine — available 24/7, no paperwork, no closing times.",
    category: "basic",
  },
  tvl: {
    term: "Total Value Locked",
    abbr: "TVL",
    oneLiner: "The total amount of money deposited into a DeFi protocol.",
    fullExplanation: "TVL measures how much crypto is currently sitting inside a protocol — deposited for lending, liquidity, staking, or other purposes. It's the most common way to measure how popular a DeFi protocol is. Higher TVL generally means more users trust and use that protocol.",
    analogy: "Like checking how much money is deposited at a bank. A bank with $10 billion in deposits is bigger and more established than one with $100,000.",
    category: "basic",
  },
  apy: {
    term: "Annual Percentage Yield",
    abbr: "APY",
    oneLiner: "How much you'd earn in a year if you deposited money, including compounding.",
    fullExplanation: "APY tells you the total yearly return on your deposit, including the effect of compounding (earning interest on your interest). A 10% APY means if you deposit $1,000, you'd have roughly $1,100 after a year — assuming the rate stays constant. In DeFi, APYs can change daily based on supply and demand.",
    analogy: "Like the interest rate on a savings account, but potentially much higher — and much more volatile.",
    riskNote: "Very high APYs (over 50%) often come with significant risk. Rates can drop quickly, and some high-yield protocols have been hacked or collapsed.",
    category: "basic",
  },
  apr: {
    term: "Annual Percentage Rate",
    abbr: "APR",
    oneLiner: "The yearly return on your deposit, without compounding factored in.",
    fullExplanation: "Similar to APY, but doesn't account for compound interest. APR is the simpler, lower number. APY is usually slightly higher because it includes the effect of reinvesting your earnings.",
    analogy: "If APY is your savings account's real return after reinvesting interest, APR is the stated interest rate before reinvesting.",
    category: "basic",
  },
  dex: {
    term: "Decentralized Exchange",
    abbr: "DEX",
    oneLiner: "A crypto trading platform with no company in the middle — trades happen directly between users.",
    fullExplanation: "A DEX lets you trade cryptocurrencies directly with other people (or liquidity pools) without trusting a centralized company. Unlike Coinbase or Binance, no one controls your funds. Popular examples include Uniswap, Curve, and dYdX.",
    analogy: "Like a farmers market where buyers and sellers trade directly — versus a grocery store that buys from farms and sells to you.",
    category: "basic",
  },
  amm: {
    term: "Automated Market Maker",
    abbr: "AMM",
    oneLiner: "An algorithm that automatically sets prices and enables trading without a traditional order book.",
    fullExplanation: "Traditional exchanges match buyers with sellers. AMMs use math formulas and liquidity pools to set prices automatically. When you trade on an AMM like Uniswap, you're trading against a pool of tokens — not another person.",
    analogy: "Like a currency exchange kiosk at the airport that automatically adjusts rates based on how much of each currency it has left.",
    category: "advanced",
  },
  liquidityPool: {
    term: "Liquidity Pool",
    oneLiner: "A shared pot of tokens that people deposit to enable trading, earning fees in return.",
    fullExplanation: "A liquidity pool is a smart contract holding two or more tokens that traders can swap against. People who deposit into the pool (liquidity providers) earn a share of the trading fees. Without liquidity pools, DEXes couldn't function — there'd be no tokens to trade against.",
    analogy: "Like a community money pot at a currency exchange. People deposit dollars and euros, and every time someone makes an exchange, the depositors split the fee.",
    riskNote: "Providing liquidity comes with impermanent loss risk — if the prices of the tokens change a lot, you might end up with less value than if you'd just held them.",
    category: "basic",
  },
  impermanentLoss: {
    term: "Impermanent Loss",
    abbr: "IL",
    oneLiner: "The temporary loss you experience as a liquidity provider when token prices diverge.",
    fullExplanation: "When you provide liquidity to a pool, you deposit equal values of two tokens. If one token's price rises significantly, the AMM automatically rebalances — selling the rising token and buying the falling one. You end up with less of the valuable token than if you'd just held both. The loss is 'impermanent' because it reverses if prices return to the original ratio.",
    analogy: "Imagine depositing 1 BTC and $30,000 into a pool. If BTC rises to $60,000, the pool rebalances — you end up with 0.707 BTC and $42,000 instead of 1 BTC and $60,000.",
    riskNote: "High volatility pairs (like ETH/new tokens) carry much more impermanent loss risk than stablecoin pairs (like USDC/USDT).",
    category: "advanced",
  },
  smartContract: {
    term: "Smart Contract",
    oneLiner: "Self-executing code on a blockchain that automatically carries out agreements.",
    fullExplanation: "A smart contract is a program stored on a blockchain that automatically executes when conditions are met — no lawyers, banks, or middlemen needed. All DeFi protocols run on smart contracts. If you deposit into a lending protocol, a smart contract holds your money and automatically pays you interest.",
    analogy: "Like a vending machine — insert money, press a button, get your snack. The machine automatically executes the transaction based on programmed rules, with no employee needed.",
    riskNote: "Smart contracts can have bugs. If hackers find a vulnerability, they can drain the funds. This is why audits matter.",
    category: "basic",
  },
  audit: {
    term: "Security Audit",
    oneLiner: "An expert review of a protocol's code to find bugs and vulnerabilities before they're exploited.",
    fullExplanation: "Before a DeFi protocol launches (or after updates), security firms review the code looking for vulnerabilities. Audits don't guarantee safety — some audited protocols have still been hacked — but unaudited protocols are significantly riskier.",
    analogy: "Like hiring a building inspector before you move into a house. It doesn't guarantee there are no problems, but it's much better than skipping the inspection entirely.",
    riskNote: "Always check if a protocol has been audited by reputable firms. Multiple audits are better than one.",
    category: "basic",
  },
  stablecoin: {
    term: "Stablecoin",
    oneLiner: "A cryptocurrency designed to maintain a stable value, usually pegged to $1 USD.",
    fullExplanation: "Unlike Bitcoin or Ethereum, stablecoins aim to always be worth exactly $1 (or another fixed amount). They come in three main types: fiat-backed (backed by real dollars in a bank, like USDC), crypto-backed (backed by other cryptocurrencies, like DAI), and algorithmic (maintained by code and incentives — the riskiest type).",
    analogy: "Like a casino chip that's always worth exactly $1 — convenient for playing the casino games without worrying about the chip's own value fluctuating.",
    riskNote: "Algorithmic stablecoins have failed catastrophically before (e.g., Terra/LUNA in 2022). Fiat-backed stablecoins carry counterparty risk from the backing institution.",
    category: "basic",
  },
  yieldFarming: {
    term: "Yield Farming",
    oneLiner: "Earning extra crypto rewards by providing liquidity or using DeFi protocols.",
    fullExplanation: "Yield farming means moving your crypto around DeFi protocols to maximize returns. This might involve depositing into liquidity pools, lending, staking, or combining multiple strategies. Rewards can come as trading fees, lending interest, or bonus token distributions.",
    analogy: "Like a bank customer who constantly moves savings between accounts chasing the best interest rate — but with much higher potential returns and risks.",
    riskNote: "Complex yield farming strategies carry compounding risks from multiple protocols, smart contract bugs, and market volatility.",
    category: "basic",
  },
  staking: {
    term: "Staking",
    oneLiner: "Locking up crypto to help secure a blockchain and earn rewards in return.",
    fullExplanation: "Proof-of-stake blockchains (like Ethereum) use validators who lock up ('stake') their crypto as collateral to validate transactions. In return, validators earn staking rewards. Liquid staking protocols let you stake and still use your tokens elsewhere.",
    analogy: "Like putting up a security deposit to work as a notary — you earn fees for verifying documents, and get your deposit back when you stop.",
    category: "basic",
  },
  liquidStaking: {
    term: "Liquid Staking",
    oneLiner: "Staking your crypto while still being able to use it in other DeFi protocols.",
    fullExplanation: "Normally, staked crypto is locked up. Liquid staking protocols (like Lido, Rocket Pool) give you a receipt token (e.g., stETH for staked ETH) that represents your staked position and earns rewards — but can also be used in other DeFi protocols as collateral or in liquidity pools.",
    analogy: "Like getting a store credit receipt when you leave your coat at coat check — you prove you still own the coat, and can use the receipt elsewhere while your coat earns rewards.",
    category: "advanced",
  },
  bridge: {
    term: "Cross-Chain Bridge",
    oneLiner: "A tool to move crypto from one blockchain to another.",
    fullExplanation: "Different blockchains (Ethereum, Solana, etc.) can't communicate directly. Bridges lock your tokens on one chain and mint equivalent tokens on another. This lets you move value across ecosystems — for example, moving ETH from Ethereum to Arbitrum to save on fees.",
    analogy: "Like a currency exchange at the airport — you give them dollars and get euros. The bridge holds your original tokens and gives you equivalent ones on the destination chain.",
    riskNote: "Bridges have been hacked for billions of dollars. They're among the riskiest DeFi infrastructure.",
    category: "basic",
  },
  cdp: {
    term: "Collateralized Debt Position",
    abbr: "CDP",
    oneLiner: "Borrow stablecoins by locking up crypto as collateral.",
    fullExplanation: "CDPs let you use your crypto as collateral to mint stablecoins. For example, lock up $200 worth of ETH to borrow $100 worth of DAI (the stablecoin). If your collateral value drops too much, it gets liquidated to repay your debt. MakerDAO pioneered this model.",
    analogy: "Like a pawn shop — you leave your watch as collateral and get cash. If you don't pay back the cash (plus interest), they keep the watch.",
    riskNote: "If the collateral price drops sharply, your position can be automatically liquidated — you lose your collateral.",
    category: "advanced",
  },
  mcap: {
    term: "Market Capitalization",
    abbr: "Market Cap",
    oneLiner: "The total value of all tokens in circulation — price multiplied by supply.",
    fullExplanation: "Market cap = current token price × total circulating supply. It's the most common way to measure a cryptocurrency's size and relative value. A protocol with $5B TVL but only $500M market cap has more value locked than the market thinks the protocol itself is worth.",
    analogy: "Like a company's stock market valuation — share price × total shares outstanding.",
    category: "basic",
  },
  mcapTvl: {
    term: "Market Cap to TVL Ratio",
    abbr: "Mcap/TVL",
    oneLiner: "How the market values a protocol compared to how much money it manages.",
    fullExplanation: "A ratio under 1 means the protocol manages more money than its market cap — it might be undervalued or the market doesn't believe it's sustainable. A very high ratio might indicate overvaluation. This metric helps identify potentially undervalued DeFi protocols.",
    category: "advanced",
  },
  liquidation: {
    term: "Liquidation",
    oneLiner: "When a loan position is automatically closed because collateral dropped below the required level.",
    fullExplanation: "If you borrow against collateral and the collateral's value drops too close to your loan amount, the protocol automatically sells your collateral to repay the debt. This protects lenders from bad debt. It's the DeFi equivalent of a margin call.",
    analogy: "Like a bank automatically selling your car if you miss too many payments on your car loan.",
    riskNote: "Market crashes can trigger mass liquidations, causing prices to drop further.",
    category: "advanced",
  },
  flashLoan: {
    term: "Flash Loan",
    oneLiner: "A loan that's borrowed and repaid in the same transaction — no collateral needed.",
    fullExplanation: "Flash loans are a DeFi innovation where you can borrow unlimited amounts with zero collateral, as long as you repay everything in the same blockchain transaction. Used for arbitrage, liquidations, and collateral swaps. If the loan isn't repaid by transaction end, the whole thing is cancelled.",
    analogy: "Like borrowing a friend's credit card to make a purchase and immediately sell it for profit, all in one motion — if you can't complete the deal, nothing happened.",
    category: "advanced",
  },
};

export const GLOSSARY_TERMS_SORTED = Object.entries(GLOSSARY)
  .sort(([, a], [, b]) => a.term.localeCompare(b.term));
