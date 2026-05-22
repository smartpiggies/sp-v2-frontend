import { createPublicClient, http, PublicClient, Chain } from "viem";
import { arbitrum } from "viem/chains";

const chainMap: Record<number, Chain> = {
  [arbitrum.id]: arbitrum,
};

const rpcMap: Record<number, string> = {
  [arbitrum.id]: "https://arb1.arbitrum.io/rpc",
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
