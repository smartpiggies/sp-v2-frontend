# SmartPiggies V1 Explorer Frontend

Next.js 14 frontend for reviving SmartPiggies as a read-only V1 explorer.
The confirmed live deployment is Arbitrum One only. Write, auction, and settlement
flows are disabled pending admin and oracle verification.

## Tech Stack

- Next.js 14 with App Router and TypeScript
- wagmi v2 + viem v2 for Arbitrum wallet/public-client access
- RainbowKit v2 for wallet connection
- Tailwind CSS v3 + shadcn/ui components
- React Query for data fetching

## Live Chain

- Arbitrum One (42161): read-only V1 explorer

Polygon, Base, and Ethereum are marked unavailable until their V1 deployments,
admin state, and oracle configuration are verified. The app does not fall back to
zero addresses for unavailable chains.

## Confirmed Arbitrum One V1 Addresses

- SmartPiggies: `0x013a50da2aF5D5d31572AABf289aFdCf8FF485Bd`
- PiggyCompanion: `0xd59624C2fC3763F388f3316cB0f287908526158A`
- TruffleToken: `0x036C4A07468558A08d594d56DE6747F7E9E43F77`
- DataProvider: `0xbC4AbCA9195Ab12316de14426f33e3Fd5496F919`
- ETHUSD resolver: `0xDAf2bb291F394f732308a760B8ce7D6d4F21a9ea`
- BTCUSD resolver: `0xb839f1E75FCB54004b6287a30C534e9C922896fD`
- XAUUSD resolver: `0xaa99B5424586B68ea89949E7685A0218D506bD5b`
- XAGUSD resolver: `0x72Ee2614953A8Cd11DaCB377Af30320913B3A5d7`
- LINKUSD resolver: `0xF6b33DE49eF37EFD2b5912Ec996b2E579983Aa30`

The typed registry lives in `lib/contractRegistry.ts`.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment Variables

No contract addresses are required in env. Confirmed public V1 addresses are
checked into the typed registry.

- `NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID` - WalletConnect Cloud project ID, optional for local read-only browsing
- `NEXT_PUBLIC_API_URL` - Backend/indexer API URL, default `http://localhost:4000`

Do not add private keys, admin wallets, RPC secrets, or deployment secrets to
`.env.local` or `.env.example`.

## Hostinger Container Deployment

The app is configured with Next.js standalone output and includes a Dockerfile:

```bash
docker build -t smartpiggies-v1-explorer .
docker run --rm -p 3000:3000 smartpiggies-v1-explorer
```

Hostinger should route traffic to container port `3000`.

## Scripts

```bash
npm run typecheck
npm run build
npm run start
```
