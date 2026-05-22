import { Address } from "viem";

export const READ_ONLY_EXPLORER_MODE = true;
export const ENABLED_LIVE_CHAIN_ID = 42161;

export const ARBITRUM_ONE_V1_CONTRACTS = {
  chainId: ENABLED_LIVE_CHAIN_ID,
  chainName: "Arbitrum One",
  network: "mainnet",
  mode: "read-only-v1-explorer",
  deployment: {
    version: "V1",
    source: "confirmed revival address set",
    adminVerification: "pending",
    oracleVerification: "pending",
    writeFlows: "disabled",
    settlementFlows: "disabled",
  },
  contracts: {
    smartPiggies: "0x013a50da2aF5D5d31572AABf289aFdCf8FF485Bd",
    piggyCompanion: "0xd59624C2fC3763F388f3316cB0f287908526158A",
    truffleToken: "0x036C4A07468558A08d594d56DE6747F7E9E43F77",
    dataProvider: "0xbC4AbCA9195Ab12316de14426f33e3Fd5496F919",
  },
  resolvers: {
    ETHUSD: "0xDAf2bb291F394f732308a760B8ce7D6d4F21a9ea",
    BTCUSD: "0xb839f1E75FCB54004b6287a30C534e9C922896fD",
    XAUUSD: "0xaa99B5424586B68ea89949E7685A0218D506bD5b",
    XAGUSD: "0x72Ee2614953A8Cd11DaCB377Af30320913B3A5d7",
    LINKUSD: "0xF6b33DE49eF37EFD2b5912Ec996b2E579983Aa30",
  },
} as const satisfies {
  chainId: number;
  chainName: string;
  network: string;
  mode: string;
  deployment: Record<string, string>;
  contracts: Record<string, Address>;
  resolvers: Record<string, Address>;
};

export const UNAVAILABLE_CHAIN_REASON =
  "Unavailable until V1 deployment, admin, and oracle addresses are verified.";
