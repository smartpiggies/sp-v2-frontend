"use client";

import { getDefaultConfig, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { arbitrum } from "wagmi/chains";

export const walletConnectProjectId = process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID ?? "";
export const walletConnectEnabled = walletConnectProjectId.length > 0;

// RainbowKit requires a non-empty projectId at module initialization, even when
// wallet UI is disabled. Use a public, obviously-non-production sentinel so the
// read-only explorer can prerender without silently pretending WalletConnect is
// configured. The ConnectButton stays disabled unless a real env value is set.
const projectId = walletConnectProjectId || "smartpiggies-read-only-explorer";

export const config = getDefaultConfig({
  appName: "SmartPiggies V1 Explorer",
  projectId,
  chains: [arbitrum],
  ssr: true,
});

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 60_000,
    },
  },
});

export { RainbowKitProvider, WagmiProvider, QueryClientProvider };
