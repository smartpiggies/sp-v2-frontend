import { Address } from "viem";
import { polygon, arbitrum, base, mainnet } from "viem/chains";
import { ChainConfig, ChainKey } from "@/types";

export const CHAINS: Record<ChainKey, ChainConfig> = {
  polygon: {
    id: polygon.id,
    name: polygon.name,
    rpc: "https://polygon-rpc.com",
    explorer: "https://polygonscan.com",
    factoryAddress: (process.env.NEXT_PUBLIC_POLYGON_FACTORY_ADDRESS ??
      "0x0000000000000000000000000000000000000000") as Address,
  },
  arbitrum: {
    id: arbitrum.id,
    name: arbitrum.name,
    rpc: "https://arb1.arbitrum.io/rpc",
    explorer: "https://arbiscan.io",
    factoryAddress: (process.env.NEXT_PUBLIC_ARBITRUM_FACTORY_ADDRESS ??
      "0x0000000000000000000000000000000000000000") as Address,
  },
  base: {
    id: base.id,
    name: base.name,
    rpc: "https://mainnet.base.org",
    explorer: "https://basescan.org",
    factoryAddress: (process.env.NEXT_PUBLIC_BASE_FACTORY_ADDRESS ??
      "0x0000000000000000000000000000000000000000") as Address,
  },
  ethereum: {
    id: mainnet.id,
    name: mainnet.name,
    rpc: "https://eth.llamarpc.com",
    explorer: "https://etherscan.io",
    factoryAddress: (process.env.NEXT_PUBLIC_ETHEREUM_FACTORY_ADDRESS ??
      "0x0000000000000000000000000000000000000000") as Address,
  },
};

export const SUPPORTED_CHAINS = [polygon, arbitrum, base, mainnet];

export const CHAIN_KEYS: ChainKey[] = ["polygon", "arbitrum", "base", "ethereum"];

export function getChainConfigById(chainId: number): ChainConfig | undefined {
  return Object.values(CHAINS).find((c) => c.id === chainId);
}

export function getChainKeyById(chainId: number): ChainKey | undefined {
  const entry = Object.entries(CHAINS).find(([, c]) => c.id === chainId);
  return entry ? (entry[0] as ChainKey) : undefined;
}
