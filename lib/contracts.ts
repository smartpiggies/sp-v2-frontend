import { Address } from "viem";
import { CHAINS, SUPPORTED_CHAINS } from "./chains";
import { ARBITRUM_ONE_V1_CONTRACTS, READ_ONLY_EXPLORER_MODE } from "./contractRegistry";
import {
  piggyFactoryAbi,
  piggyOptionAbi,
  auctionManagerAbi,
  oracleResolverAbi,
  oracleRegistryAbi,
} from "./abis";

export interface ContractAddresses {
  factory?: Address;
  auctionManager?: Address;
  oracleResolver?: Address;
  oracleRegistry?: Address;
  smartPiggies?: Address;
  piggyCompanion?: Address;
  truffleToken?: Address;
  dataProvider?: Address;
  resolvers?: typeof ARBITRUM_ONE_V1_CONTRACTS.resolvers;
}

export function getContractAddresses(chainId: number): ContractAddresses {
  const config = Object.values(CHAINS).find((c) => c.id === chainId);
  if (!config || config.status !== "live") {
    return {};
  }

  return {
    factory: config.factoryAddress,
    auctionManager: config.auctionManagerAddress,
    oracleResolver: config.oracleResolverAddress,
    oracleRegistry: config.oracleRegistryAddress,
    smartPiggies: ARBITRUM_ONE_V1_CONTRACTS.contracts.smartPiggies,
    piggyCompanion: ARBITRUM_ONE_V1_CONTRACTS.contracts.piggyCompanion,
    truffleToken: ARBITRUM_ONE_V1_CONTRACTS.contracts.truffleToken,
    dataProvider: ARBITRUM_ONE_V1_CONTRACTS.contracts.dataProvider,
    resolvers: ARBITRUM_ONE_V1_CONTRACTS.resolvers,
  };
}

export { piggyFactoryAbi, piggyOptionAbi, auctionManagerAbi, oracleResolverAbi, oracleRegistryAbi };
export { SUPPORTED_CHAINS };
export { ARBITRUM_ONE_V1_CONTRACTS, READ_ONLY_EXPLORER_MODE };
