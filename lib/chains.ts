import { Address } from "viem";
import { polygon, arbitrum, base, mainnet } from "viem/chains";
import { ChainConfig, ChainKey } from "@/types";
import { ARBITRUM_ONE_V1_CONTRACTS, UNAVAILABLE_CHAIN_REASON } from "./contractRegistry";

export const CHAINS: Record<ChainKey, ChainConfig> = {
  polygon: {
    id: polygon.id,
    name: polygon.name,
    rpc: "https://polygon-rpc.com",
    explorer: "https://polygonscan.com",
    status: "unavailable",
    statusReason: UNAVAILABLE_CHAIN_REASON,
  },
  arbitrum: {
    id: arbitrum.id,
    name: "Arbitrum One",
    rpc: "https://arb1.arbitrum.io/rpc",
    explorer: "https://arbiscan.io",
    status: "live",
    factoryAddress: ARBITRUM_ONE_V1_CONTRACTS.contracts.smartPiggies as Address,
  },
  base: {
    id: base.id,
    name: base.name,
    rpc: "https://mainnet.base.org",
    explorer: "https://basescan.org",
    status: "unavailable",
    statusReason: UNAVAILABLE_CHAIN_REASON,
  },
  ethereum: {
    id: mainnet.id,
    name: mainnet.name,
    rpc: "https://eth.llamarpc.com",
    explorer: "https://etherscan.io",
    status: "unavailable",
    statusReason: UNAVAILABLE_CHAIN_REASON,
  },
};

export const SUPPORTED_CHAINS = [arbitrum] as const;
export const LIVE_CHAIN_KEYS: ChainKey[] = ["arbitrum"];

export const CHAIN_KEYS: ChainKey[] = ["polygon", "arbitrum", "base", "ethereum"];

export function getChainConfigById(chainId: number): ChainConfig | undefined {
  return Object.values(CHAINS).find((c) => c.id === chainId);
}

export function getChainKeyById(chainId: number): ChainKey | undefined {
  const entry = Object.entries(CHAINS).find(([, c]) => c.id === chainId);
  return entry ? (entry[0] as ChainKey) : undefined;
}
