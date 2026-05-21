# SmartPiggies V2 Frontend

Next.js 14 frontend for the SmartPiggies V2 peer-to-peer OTC cash-settled options protocol.

## Tech Stack

- **Next.js 14** with App Router (TypeScript)
- **wagmi v2 + viem v2** for multi-chain wallet interaction
- **RainbowKit v2** for wallet connection
- **Tailwind CSS v3** + shadcn/ui components
- **React Query** for data fetching

## Supported Chains

- Polygon (137)
- Arbitrum One (42161)
- Base (8453)
- Ethereum (1)

## Setup

```bash
npm install
cp .env.example .env.local
# Fill in env vars
npm run dev
```

## Environment Variables

See `.env.example` for required variables:
- `NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID` — WalletConnect Cloud project ID
- `NEXT_PUBLIC_ALCHEMY_ID` — Alchemy API key (optional, for better RPC)
- `NEXT_PUBLIC_API_URL` — Backend API URL (default: http://localhost:4000)
- `NEXT_PUBLIC_*_FACTORY_ADDRESS` — Deployed PiggyFactory addresses per chain

## Project Structure

```
app/
  page.tsx          — Landing page
  create/           — Create option flow (4-step form)
  explore/          — Browse/filter all options
  option/[id]/      — Option detail + auction + settlement
  portfolio/        — User's positions
components/
  layout/           — Header, Footer
  option/           — OptionCard, OptionTable
  auction/          — AuctionPanel, CountdownTimer
  oracle/           — PriceDisplay, SettlementStatus
  wallet/           — ConnectButton
  ui/               — shadcn/ui primitives
hooks/              — wagmi hooks for contracts
lib/                — Chain config, ABIs, contract helpers
types/              — TypeScript types
```
