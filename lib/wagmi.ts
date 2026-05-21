"use client";

import { getDefaultConfig, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { polygon, arbitrum, base, mainnet } from "wagmi/chains";

const projectId = process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID ?? "";

export const config = getDefaultConfig({
  appName: "SmartPiggies V2",
  projectId,
  chains: [polygon, arbitrum, base, mainnet],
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
