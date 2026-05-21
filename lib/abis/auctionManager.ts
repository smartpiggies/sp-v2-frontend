import { parseAbi } from "viem";

export const auctionManagerAbi = parseAbi([
  "struct AuctionDetails { uint256 startTime; uint256 expiryTime; uint256 startPrice; uint256 reservePrice; uint256 timeStep; uint256 priceStep; uint256 limitPrice; int256 oraclePrice; uint256 auctionPremium; uint256 cooldownEnd; address activeBidder; bool isActive; bool bidLimitSet; bool bidCleared; bool inProgress; }",
  "event AuctionStarted(address indexed optionAddress, address indexed seller, uint256 startPrice, uint256 reservePrice, uint256 expiryTime)",
  "event BidPlaced(address indexed optionAddress, address indexed bidder, uint256 bidAmount, uint256 cooldownEnd)",
  "event AuctionSettled(address indexed optionAddress, address indexed buyer, address indexed seller, uint256 premium, uint256 fee)",
  "event AuctionEnded(address indexed optionAddress, address indexed seller)",
  "event BidReclaimed(address indexed optionAddress, address indexed bidder, uint256 amount)",
  "function startAuction(address optionAddress, uint256 startPrice, uint256 reservePrice, uint256 auctionLength, uint256 timeStep, uint256 priceStep, uint256 limitPrice, bool bidLimitSet) external",
  "function endAuction(address optionAddress) external",
  "function placeBid(address optionAddress, uint256 oracleFee) external",
  "function placeRFPBid(address optionAddress, uint256 oracleFee) external",
  "function reclaimBid(address optionAddress) external",
  "function satisfyAuction(address optionAddress) external",
  "function satisfyRFPBidAuction(address optionAddress) external",
  "function satisfyRFPSpotAuction(address optionAddress) external",
  "function getAuctionDetails(address optionAddress) external view returns (AuctionDetails memory)",
  "function oracleCallback(address optionAddress, int256 price) external",
  "function isAuctionActive(address optionAddress) external view returns (bool)",
  "function getBidCooldown() external view returns (uint256)",
  "function getCurrentAuctionPrice(address optionAddress) external view returns (uint256)",
] as const);
