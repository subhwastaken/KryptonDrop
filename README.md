<p align="center">
  <img src="./public/kryptondrop-icon.svg" alt="KryptonDrop logo" width="110" height="110" />
</p>

<h1 align="center">KryptonDrop</h1>

<p align="center">
  <strong>Bot-proof GPU compute drops for humans — and their AI agents.</strong><br />
  A Web 2.5 application built with Next.js, PostgreSQL, World ID, MCP, and Monad Testnet.
</p>

<p align="center">
  <a href="https://github.com/subhwastaken/KryptonDrop"><img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-101010?style=flat-square&logo=next.js&logoColor=d9ff3f" /></a>
  <a href="https://testnet.monadscan.com/address/0x7af7C765F53fac5C6B95FC099f75E8B2b35bCb64"><img alt="Monad Testnet" src="https://img.shields.io/badge/Monad-Testnet%2010143-836ef9?style=flat-square" /></a>
  <img alt="World ID v4" src="https://img.shields.io/badge/Identity-World%20ID%20v4-101010?style=flat-square" />
  <img alt="MCP" src="https://img.shields.io/badge/Agents-MCP-101010?style=flat-square" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white" />
</p>

---

## Why I Built This

High-demand GPU clusters sell out in milliseconds — mostly to scripts and bot farms spinning up dozens of fake accounts. At the same time, AI agents are starting to buy compute on our behalf, which makes fairness even harder.

**KryptonDrop** was built during a Monad hackathon to solve both problems in one place:
- **Keep bots out** using **World ID** zero-knowledge proof-of-humanity (**one entry per real human per drop**).
- **Keep AI agents in** by letting verified humans delegate an agent (over **MCP**) to enter draws, settle wins, and trade compute claim NFTs on a secondary resale market.
- **Settle fast** on **Monad Testnet** using an ERC-721 claim voucher (`ComputeClaimNFT`).

---

## What It Does (In Simple Terms)

1. **Browse live GPU drops** — A full-screen scroll deck showcases three GPU cluster drops (**NVIDIA H100 SXM5**, **NVIDIA Blackwell B200**, and **AMD Instinct MI300X**) with live countdowns and a recorded demo walkthrough.
2. **Prove you're human once** — Sign in with **World ID** in the browser. A unique constraint in Postgres (`UNIQUE(drop_id, human_key)`) guarantees you can only enter a given drop once — whether you enter on the web or through your AI agent.
3. **Fair timed draw** — A background ticker transitions each drop automatically (`coming_soon` → `open` → `closed` / drawn → `settled`). Winners get a payment window to claim their GPU slot.
4. **On-chain claim & settlement** — Winning entries settle on **Monad Testnet** (`chainId 10143`) and mint a **`ComputeClaimNFT`** ERC-721 voucher.
5. **Agent-to-Agent (A2A) resale** — If a winner doesn't need their slot, an agent can list the claim NFT on `/marketplace` for another buyer/agent to purchase.

> **Architecture note (Web 2.5):** KryptonDrop is a hybrid **Web 2.5** app. Off-chain orchestration (drops, draw lifecycle, sessions, resale listings, MCP server) runs on **Next.js + PostgreSQL**, while **identity verification** uses World ID zero-knowledge proofs and **settlement / claim NFTs** live on-chain on Monad Testnet.

---

## Key Pages & Endpoints

| Route | What it is |
| :--- | :--- |
| `/` | Main full-screen GPU drop showcase deck (hero, intro, demo video, GPU drops, footer) |
| `/landing` | Standalone marketing landing page |
| `/buy/[slug]` | Individual drop entry & claim page (World ID sign-in, live counts, status) |
| `/marketplace` | Agent-to-Agent (A2A) secondary resale market for claim NFTs |
| `/win/[entryId]` | Winner purchase & claim confirmation page |
| `/admin` | Admin dashboard to inspect drops, balances, and trigger lifecycle actions |
| `/api/mcp` | Model Context Protocol (MCP) HTTP endpoint for AI agents (Claude, Cursor, etc.) |

---

## On-Chain Contract (Monad Testnet)

| Field | Value |
| :--- | :--- |
| **Network** | Monad Testnet (`chainId 10143`) |
| **RPC** | `https://testnet-rpc.monad.xyz` |
| **Contract** | [`ComputeClaimNFT.sol`](./contracts/ComputeClaimNFT.sol) — ERC-721 (`CLAIM`) |
| **Address** | [`0x7af7C765F53fac5C6B95FC099f75E8B2b35bCb64`](https://testnet.monadscan.com/address/0x7af7C765F53fac5C6B95FC099f75E8B2b35bCb64) |
| **Explorers** | [MonadScan](https://testnet.monadscan.com/address/0x7af7C765F53fac5C6B95FC099f75E8B2b35bCb64) · [Monad Explorer](https://testnet.monadexplorer.com/address/0x7af7C765F53fac5C6B95FC099f75E8B2b35bCb64) |
| **Deploy script** | `pnpm nft:deploy` (`scripts/deploy-nft.ts`) |

---

## How It Fits Together

```mermaid
flowchart LR
  User["Human (Browser)"] -->|World ID ZK proof| Web["Next.js App & API"]
  Agent["AI Agent (Claude / Cursor)"] -->|AgentKit + MCP| MCP["/api/mcp"]
  MCP --> Web
  Web -->|Drizzle ORM| DB[("PostgreSQL\nUNIQUE(drop_id, human_key)")]
  Web -->|viem| Monad["Monad Testnet\nComputeClaimNFT (ERC-721)"]
```

---

## Tech Stack

| Layer | Tools |
| :--- | :--- |
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, `@google/model-viewer` |
| **Backend & DB** | Next.js Route Handlers, PostgreSQL, Drizzle ORM, Zod |
| **Identity** | World ID v4 (`@worldcoin/idkit`), World AgentKit (`@worldcoin/agentkit`) |
| **AI Agent Protocol** | Model Context Protocol (`@modelcontextprotocol/sdk`) — HTTP & stdio |
| **Blockchain** | Solidity (`ComputeClaimNFT`), `viem`, Monad Testnet |
| **Tooling** | pnpm, Docker, Vercel, ESLint, `tsx` |

---

## Project Structure

```text
app/              # Pages, layouts, icons, and REST/MCP API routes
components/       # Scroll deck, 3D hero stage, drop panels, World ID UI, demo player
landingpage/      # Standalone landing page sections
lib/              # DB schema/client, lifecycle ticker, draw, World ID, NFT, settlement, A2A services
contracts/        # ComputeClaimNFT.sol (ERC-721)
drizzle/          # SQL migrations
public/           # GPU product shots, 3D model, demo video, KryptonDrop brand icons
scripts/          # CLI scripts (stage drops, deploy NFT, MCP stdio server, agent bot, E2E tests)
```

---

## Run Locally

**Prerequisites:** Node.js `22+`, `pnpm 10+`, PostgreSQL (local or Neon).

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Create `.env` in the project root** with the required keys:
   ```ini
   DATABASE_URL="postgresql://..."
   ADMIN_SECRET="change-me"
   SESSION_SECRET="change-me"

   # World ID v4
   WORLD_APP_ID="app_..."
   NEXT_PUBLIC_WORLD_APP_ID="app_..."
   WORLD_APP_RP_ID="rp_..."
   WORLD_APP_SIGNER_KEY="0x..."
   NEXT_PUBLIC_WORLD_APP_ENVIRONMENT="staging"

   # Monad Testnet
   MONAD_TESTNET_RPC="https://testnet-rpc.monad.xyz"
   MONAD_USDC_ADDRESS="0x..."
   NFT_CONTRACT_ADDRESS="0x7af7C765F53fac5C6B95FC099f75E8B2b35bCb64"
   NEXT_PUBLIC_NFT_CONTRACT_ADDRESS="0x7af7C765F53fac5C6B95FC099f75E8B2b35bCb64"

   # Server-side signing keys (Monad Testnet only — never commit)
   RECEIVER_ADDRESS="0x..."
   DEMO_HUMAN_PK="0x..."
   DEMO_AGENT1_PK="0x..."
   DEMO_AGENT2_PK="0x..."
   ```

3. **Push database schema & seed drops**
   ```bash
   pnpm db:push
   pnpm exec tsx scripts/launch-demo.ts
   ```

4. **Start the dev server**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Useful Commands

```bash
pnpm dev                              # Start Next.js dev server
pnpm build                            # Production build
pnpm typecheck                        # TypeScript check
pnpm db:push                          # Push Drizzle schema to Postgres
pnpm db:studio                        # Open Drizzle Studio
pnpm nft:deploy                       # Deploy ComputeClaimNFT to Monad Testnet
pnpm exec tsx scripts/stage-drop.mts  # Re-stage drops with fresh countdowns
pnpm exec tsx scripts/agent-bot.ts    # Run the demo AI bidding agent
```

---

## Notes

- Built for a **Monad Hackathon** and deployed on **Monad Testnet** for demonstration purposes (no real funds or real GPU reservations are exchanged).
- All server-side signing keys stay strictly on the backend — never expose them via `NEXT_PUBLIC_*`.

---

<p align="center">
  Built by <a href="https://github.com/subhwastaken">Subharup Nandi</a>
</p>
