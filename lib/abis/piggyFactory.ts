import { parseAbi } from "viem";

export const piggyFactoryAbi = parseAbi([
  "event PiggyCreated(address indexed creator, address indexed piggyAddress, address collateralToken, bool isPut, bool isEuropean, uint256 strikePrice, uint256 expiryTime)",
  "function createPiggy(address collateralToken, address dataResolver, address arbiter, uint256 collateralAmount, uint256 lotSize, int256 strikePrice, uint256 expiryTime, bool isEuropean, bool isPut) external returns (address)",
  "function createRFP(address collateralToken, address dataResolver, address arbiter, uint256 reqCollateral, uint256 lotSize, int256 strikePrice, uint256 expiryTime, bool isEuropean, bool isPut) external returns (address)",
  "function createSplitPiggy(address originalWriter, address originalHolder, address collateralToken, address dataResolver, address arbiter, uint256 collateralAmount, uint256 lotSize, int256 strikePrice, uint256 expiryTime, bool isEuropean, bool isPut) external returns (address)",
  "function getAdmin() external view returns (address)",
  "function getFeeParameters() external view returns (address feeAddress, uint256 feePercent, uint256 feeResolution)",
  "function getAuctionManager() external view returns (address)",
  "function getArbitrationManager() external view returns (address)",
  "function getOracleResolver() external view returns (address)",
] as const);
