import { Address } from "viem";

export type OptionType = "put" | "call";
export type ExerciseStyle = "european" | "american";
export type OptionKind = "standard" | "rfp";

export interface OptionDetails {
  writer: Address;
  holder: Address;
  collateralToken: Address;
  dataResolver: Address;
  arbiter: Address;
  collateralAmount: bigint;
  lotSize: bigint;
  strikePrice: bigint;
  expiryTime: bigint;
  settlementPrice: bigint;
  arbitrationLock: bigint;
  isEuropean: boolean;
  isPut: boolean;
  isRequest: boolean;
  hasBeenSettled: boolean;
  hasBeenCleared: boolean;
}

export interface AuctionDetails {
  startTime: bigint;
  expiryTime: bigint;
  startPrice: bigint;
  reservePrice: bigint;
  timeStep: bigint;
  priceStep: bigint;
  limitPrice: bigint;
  oraclePrice: bigint;
  auctionPremium: bigint;
  cooldownEnd: bigint;
  activeBidder: Address;
  isActive: boolean;
  bidLimitSet: boolean;
  bidCleared: boolean;
  inProgress: boolean;
}

export interface OptionItem {
  id: string;
  address: Address;
  chainId: number;
  writer: Address;
  holder: Address;
  collateralToken: Address;
  collateralAmount: bigint;
  strikePrice: bigint;
  expiryTime: bigint;
  lotSize: bigint;
  isPut: boolean;
  isEuropean: boolean;
  isRequest: boolean;
  hasBeenSettled: boolean;
  hasBeenCleared: boolean;
  settlementPrice?: bigint;
  createdAt?: bigint;
}

export interface PriceRequest {
  requester: Address;
  targetContract: Address;
  expiryTime: bigint;
  requestType: number; // 0 = BID_PRICE, 1 = SETTLEMENT_PRICE
  hasBeenFulfilled: boolean;
}

export interface CreateOptionParams {
  collateralToken: Address;
  dataResolver: Address;
  arbiter: Address;
  collateralAmount: bigint;
  lotSize: bigint;
  strikePrice: bigint;
  expiryTime: bigint;
  isEuropean: boolean;
  isPut: boolean;
}

export interface ChainConfig {
  id: number;
  name: string;
  rpc: string;
  explorer: string;
  status: "live" | "unavailable";
  statusReason?: string;
  factoryAddress?: Address;
  auctionManagerAddress?: Address;
  oracleResolverAddress?: Address;
  oracleRegistryAddress?: Address;
}

export type ChainKey = "polygon" | "arbitrum" | "base" | "ethereum";
