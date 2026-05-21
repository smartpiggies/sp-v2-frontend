import { parseAbi } from "viem";

export const piggyOptionAbi = parseAbi([
  "struct OptionDetails { address writer; address holder; address collateralToken; address dataResolver; address arbiter; uint256 collateralAmount; uint256 lotSize; int256 strikePrice; uint256 expiryTime; int256 settlementPrice; uint256 arbitrationLock; bool isEuropean; bool isPut; bool isRequest; bool hasBeenSettled; bool hasBeenCleared; }",
  "event OptionSettled(address indexed settler, address indexed writer, address indexed holder, uint256 writerPayout, uint256 holderPayout)",
  "event SettlementRequested(address indexed requester, address indexed dataResolver, uint256 oracleFee)",
  "event OracleReturned(address indexed resolver, int256 price, uint256 timestamp)",
  "event OptionSplit(address indexed splitter, address indexed originalPiggy, address splitPiggyOne, address splitPiggyTwo, uint256 splitAmount)",
  "event OptionTransferred(address indexed from, address indexed to)",
  "function getDetails() external view returns (OptionDetails memory)",
  "function transfer(address to) external",
  "function requestSettlementPrice(uint256 oracleFee) external payable",
  "function settle() external",
  "function split(uint256 splitAmount) external returns (address)",
  "function oracleCallback(int256 price) external",
  "function reclaimCollateral() external",
] as const);
