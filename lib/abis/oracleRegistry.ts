import { parseAbi } from "viem";

export const oracleRegistryAbi = parseAbi([
  "event OracleRegistered(address indexed oracle, uint256 indexed index)",
  "event OracleRemoved(address indexed oracle)",
  "event OracleStatusUpdated(address indexed oracle, bool active)",
  "function registerOracle(address oracle) external returns (uint256)",
  "function removeOracle(address oracle) external",
  "function setOracleStatus(address oracle, bool active) external",
  "function isOracle(address oracle) external view returns (bool)",
  "function isOracleActive(address oracle) external view returns (bool)",
  "function getOracleCount() external view returns (uint256)",
  "function getOracleAt(uint256 index) external view returns (address)",
  "function getAllOracles() external view returns (address[] memory)",
  "function getActiveOracles() external view returns (address[] memory)",
  "function getRandomOracle() external view returns (address)",
  "function getPrimaryOracle() external view returns (address)",
] as const);
