import { Address } from "viem";
import { CHAINS, SUPPORTED_CHAINS } from "./chains";
import {
  piggyFactoryAbi,
  piggyOptionAbi,
  auctionManagerAbi,
  oracleResolverAbi,
  oracleRegistryAbi,
} from "./abis";

export interface ContractAddresses {
  factory: Address;
  auctionManager?: Address;
  oracleResolver?: Address;
  oracleRegistry?: Address;
}

export function getContractAddresses(chainId: number): ContractAddresses {
  const config = Object.values(CHAINS).find((c) => c.id === chainId);
  return {
    factory: config?.factoryAddress ?? "0x0000000000000000000000000000000000000000",
    auctionManager: config?.auctionManagerAddress,
    oracleResolver: config?.oracleResolverAddress,
    oracleRegistry: config?.oracleRegistryAddress,
  };
}

export { piggyFactoryAbi, piggyOptionAbi, auctionManagerAbi, oracleResolverAbi, oracleRegistryAbi };
export { SUPPORTED_CHAINS };
