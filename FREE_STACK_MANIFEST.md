# 🆓 Free Stack Manifest — Zero Cost Technology Choices
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# This document lists EVERY tool we'll use. All free. No exceptions.
# I've researched each one. You do NOT need to fill this — just review it.
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

---

## 🏗️ FRONTEND

| Tool | Purpose | Cost | Why This |
|------|---------|------|----------|
| **Next.js 15** | React framework | Free | SSR, routing, API routes built-in |
| **Vanilla CSS + CSS Variables** | Styling | Free | No dependency, full control, design tokens |
| **Monaco Editor** | In-browser code/text editor | Free | Same editor as VS Code — rich markdown editing |
| **React Markdown** | Render markdown | Free | Preview challenge content |
| **Framer Motion** | Animations | Free | Smooth micro-animations |

## 🔧 BACKEND

| Tool | Purpose | Cost | Why This |
|------|---------|------|----------|
| **PocketBase** | Database + Auth + API | Free | Single binary, zero config, SQLite-based |
| **OR: Next.js API Routes** | Lightweight API | Free | If we keep it simpler (no separate backend) |
| **Python (optional)** | AI evaluation scripts | Free | Only if we add local LLM scoring |

### Why PocketBase over Supabase/Firebase?
- **Single binary** — download, run, done. No Docker, no containers
- **Built-in auth** — email/password, OAuth (GitHub, Google) out of the box
- **Admin dashboard** — free UI to manage data
- **SQLite** — zero database setup, data stored as a single file
- **REST API auto-generated** — every collection gets CRUD endpoints instantly
- **Real-time subscriptions** — live updates if needed
- **Self-hosted** — runs on your Mac locally, then deploy to any $0 VPS
- Download: https://pocketbase.io

## 🤖 AI / LOCAL LLM (for smart scoring — optional but recommended)

| Tool | Purpose | Cost | Why This |
|------|---------|------|----------|
| **Ollama** | Run LLMs locally | Free | One-command install, runs on Mac M-series |
| **Llama 3.1 8B** | General reasoning | Free | Best open-source model for its size |
| **Mistral 7B** | Fast evaluation | Free | Lightweight, fast responses |
| **Gemma 2 9B** | Text quality scoring | Free | Google's model, great for evaluation |
| **DeepEval** | LLM evaluation framework | Free | Pytest-based, supports Ollama as judge |

### How AI Scoring Works (LLM-as-Judge)
```
User submits answer
       ↓
Local LLM (Ollama + Llama3) reads:
  - The challenge prompt
  - The user's answer  
  - The scoring rubric
       ↓
LLM outputs: { score: 4/5, feedback: "Good active voice, but missing..." }
       ↓
Score saved to PocketBase
```
**Cost: $0** — everything runs on your Mac.

## 📦 HOSTING & DEPLOYMENT

| Tool | Purpose | Free Tier | Why This |
|------|---------|-----------|----------|
| **Cloudflare Pages** | Frontend hosting | Unlimited bandwidth, 500 builds/mo | Best free tier, commercial OK |
| **Cloudflare Workers** | Edge functions | 100K req/day | Serverless backend if needed |
| **Fly.io** | PocketBase hosting | 3 shared VMs free | Run PocketBase in cloud |
| **OR: Railway** | PocketBase hosting | $5 free credit/mo | Alternative to Fly.io |
| **GitHub** | Source code | Free | Unlimited public repos |
| **GitHub Actions** | CI/CD | 2000 min/mo free | Auto-deploy on push |

### Deployment Path
```
LOCAL DEV (Phase 1)          →    CLOUD (Phase 2)
─────────────────                ─────────────────
Next.js: localhost:3000          Cloudflare Pages
PocketBase: localhost:8090       Fly.io (free VM)
Ollama: localhost:11434          Optional: Replicate free tier
```

## 🎨 DESIGN & ASSETS

| Tool | Purpose | Cost |
|------|---------|------|
| **Google Fonts (Inter, JetBrains Mono)** | Typography | Free |
| **Lucide Icons** | Icon library | Free |
| **Heroicons** | Alternative icons | Free |
| **Unsplash** | Stock photos (if needed) | Free |
| **Excalidraw** | Diagrams for challenges | Free |

## 🧪 TESTING & QUALITY

| Tool | Purpose | Cost |
|------|---------|------|
| **Vitest** | Unit tests | Free |
| **Playwright** | E2E browser tests | Free |
| **ESLint + Prettier** | Code quality | Free |
| **Lighthouse** | Performance audit | Free (built into Chrome) |

## 📚 LEARNING RESOURCES (ALL FREE)

| Resource | What You'll Learn | URL |
|----------|-------------------|-----|
| **Ollama docs** | Running local LLMs | https://ollama.ai |
| **PocketBase docs** | Backend/Auth/DB | https://pocketbase.io/docs |
| **Next.js Learn** | React framework | https://nextjs.org/learn |
| **Write the Docs** | TW community | https://www.writethedocs.org |
| **Google TW Course** | TW fundamentals | https://developers.google.com/tech-writing |
| **DeepEval docs** | LLM evaluation | https://docs.confident-ai.com |

## 🔑 TOOLS FOR MULTI-AGENT DEVELOPMENT

| Tool | Role | Cost |
|------|------|------|
| **This conversation (Antigravity/Gemini)** | Architect + Lead Dev | Free |
| **Gemini CLI (terminal)** | Parallel agent sessions | Free |
| **Claude.ai (free tier)** | Content writing agent | Free |
| **ChatGPT (free tier)** | Brainstorming / backup | Free |
| **GitHub Copilot (free tier)** | Inline code completion | Free |
| **Ollama + local models** | AI features in the app | Free |

---

## TOTAL COST: $0.00

Every single tool above is free for our use case.
No credit cards. No trials. No "free for 14 days."
