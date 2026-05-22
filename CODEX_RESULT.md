# Codex Result

## Summary

- Added `lib/contractRegistry.ts` with the confirmed Arbitrum One V1 SmartPiggies, PiggyCompanion, TruffleToken, DataProvider, and resolver addresses.
- Made Arbitrum One the only enabled live chain for wagmi/viem and marked Polygon, Base, and Ethereum unavailable until verification.
- Removed zero-address fallbacks from chain/contract helpers.
- Updated UI copy, homepage registry links, and write-facing controls for read-only V1 explorer mode; write, auction, and settlement flows are disabled pending admin/oracle verification.
- Added Next.js standalone output, Dockerfile, `.dockerignore`, and `.gitignore` for Hostinger container deployment.
- Added a WalletConnect guard: wallet UI is disabled unless `NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID` is set; read-only explorer builds with a non-production sentinel to satisfy RainbowKit prerender constraints.
- Updated `.env.example` and `README.md` so contract addresses are registry-backed and no secrets are introduced.

## Verification

- `npm install`: passed locally and generated `package-lock.json`.
- `npm run typecheck`: passed.
- `npm run build`: passed.
- Deployed container build on Hostinger: passed.
- Browser verification on `https://smartpiggies.com/`: page renders as `SmartPiggies V1 Explorer` with read-only copy and confirmed Arbitrum registry.

## Remaining Warnings

- Next.js is still `14.2.18`, which npm reports has a security advisory. Upgrade to a patched Next 14/15 release in a follow-up dependency pass.
- `npm audit` reports dependency vulnerabilities inherited from the current RainbowKit/wagmi/Next stack.
- Build emits optional MetaMask SDK warnings about `@react-native-async-storage/async-storage`; production build still succeeds.
