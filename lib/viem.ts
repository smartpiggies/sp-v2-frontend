import { createPublicClient, http, PublicClient, Chain } from "viem";
import { polygon, arbitrum, base, mainnet } from "viem/chains";

const chainMap: Record<number, Chain> = {
  [polygon.id]: polygon,
  [arbitrum.id]: arbitrum,
  [base.id]: base,
  [mainnet.id]: mainnet,
};

const rpcMap: Record<number, string> = {
  [polygon.id]: "https://polygon-rpc.com",
  [arbitrum.id]: "https://arb1.arbitrum.io/rpc",
  [base.id]: "https://mainnet.base.org",
  [mainnet.id]: "https://eth.llamarpc.com",
};

export function getPublicClient(chainId: number): PublicClient {
  const chain = chainMap[chainId];
  const url = rpcMap[chainId];
  if (!chain || !url) {
    throw new Error(`Unsupported chainId: ${chainId}`);
  }
  return createPublicClient({
    chain,
    transport: http(url),
  }) as PublicClient;
}
