import { parseAbi } from "viem";

export const oracleResolverAbi = parseAbi([
  "struct PriceRequest { address requester; address targetContract; uint256 expiryTime; uint8 requestType; bool hasBeenFulfilled; }",
  "event PriceRequested(uint256 indexed requestId, address indexed requester, address indexed targetContract, address oracle, uint8 requestType, uint256 fee)",
  "event PriceFulfilled(uint256 indexed requestId, address indexed targetContract, int256 price, uint8 requestType)",
  "function requestPrice(address targetContract, uint256 expiryTime, uint8 requestType) external payable returns (uint256 requestId)",
  "function fulfillPriceRequest(uint256 requestId, int256 price) external",
  "function getPriceRequest(uint256 requestId) external view returns (PriceRequest memory)",
  "function registerOracle(address oracle) external",
  "function removeOracle(address oracle) external",
  "function isOracle(address oracle) external view returns (bool)",
] as const);
