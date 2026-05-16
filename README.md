# TWScorecard

*Write great docs, one challenge at a time.*

A free, open-source platform for technical writers to practice their craft with real-world scenarios and get instant AI feedback. Built as a "LeetCode for Tech Writers."

## Tech Stack
- **Frontend**: Next.js 15 (App Router), React, framer-motion
- **Backend/DB**: PocketBase (SQLite)
- **AI Scoring**: Ollama + Llama 3
- **Styling**: Vanilla CSS with custom tokens

## Local Setup Instructions

### 1. Start the PocketBase Backend
Navigate to the `pocketbase` directory and run the executable:
```bash
cd pocketbase
./pocketbase serve
```
Your backend will be running at `http://localhost:8090`. 
Visit `http://localhost:8090/_/` to access the Admin UI and create your first admin account.

### 2. Start the Local AI Evaluator (Ollama)
Ensure you have [Ollama](https://ollama.ai/) installed. Pull the Llama 3 model if you haven't already:
```bash
ollama run llama3
```
Keep Ollama running in the background.

### 3. Start the Next.js Frontend
In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
The app will be running at `http://localhost:3000`.

### 4. Seed Initial Challenges
Once PocketBase is running, you can seed the database with the sample challenges:
```bash
cd scripts
node seed-challenges.js
```
*(Note: Ensure your PocketBase API rules allow creating records in the "challenges" collection before running the script.)*

## Architecture Highlights
- **Three-Mode Evaluation**: Supports self-assessment, auto-rubric scoring, and full AI LLM evaluation.
- **Split-Pane Workspace**: Monaco Editor integrated alongside markdown-rendered prompts.
- **Local First**: AI scoring hits local Ollama instance (saving costs and protecting privacy).

## Deployment (Day 7 Roadmap)
- **Frontend**: Connect GitHub repo to Cloudflare Pages for free bandwidth.
- **Backend**: Deploy the PocketBase single binary to Fly.io free tier.
- **AI Worker**: Deploy Ollama/Llama 3 to a cheap GPU VPS (like RunPod/Modal) or keep local-only for users.

---
Built by the One-Man Product Company.
