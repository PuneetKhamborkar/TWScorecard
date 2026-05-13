# 🤖 Agent Playbook — Multi-Agent Development Workflow
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# How to use multiple free AI agents as a software development team.
# You are the Tech Lead. Each agent gets a focused job.
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

---

## YOUR ROLE: Tech Lead / Product Owner

You don't need to write code. You need to:
1. Make decisions (fill out the brief)
2. Route tasks to the right agent
3. Copy files between agent sessions when needed
4. Test and approve output

---

## AGENT ROSTER

```
┌─────────────────────────────────────────────────────────┐
│                    YOU (Tech Lead)                       │
│            Decisions · Review · Integration              │
└───────────┬──────────┬──────────┬──────────┬────────────┘
            │          │          │          │
      ┌─────▼────┐ ┌──▼─────┐ ┌─▼──────┐ ┌▼─────────┐
      │ Agent 1  │ │Agent 2 │ │Agent 3 │ │ Agent 4  │
      │Architect │ │Frontend│ │Content │ │ AI/Eval  │
      │ (THIS)   │ │  Dev   │ │Engineer│ │  Dev     │
      └──────────┘ └────────┘ └────────┘ └──────────┘
```

### Agent 1: Architect (THIS conversation)
- **Tool**: This Antigravity session
- **Job**: System design, API contracts, coordination, infrastructure
- **Handles**: Project setup, database schema, file structure, deployment

### Agent 2: Frontend Developer
- **Tool**: New Antigravity/Gemini session
- **Job**: Build UI pages and components
- **Paste to it**: The API contract + design spec (I'll generate these)
- **What it builds**: Homepage, challenge list, challenge workspace, profile page

### Agent 3: Content Engineer
- **Tool**: Claude.ai (free) or ChatGPT (free)
- **Job**: Write 20-30 challenges with rubrics and model answers
- **Paste to it**: The challenge schema + SAMPLE_CHALLENGES.md as reference
- **What it produces**: JSON/YAML files with challenge data

### Agent 4: AI/Evaluation Developer
- **Tool**: New Antigravity/Gemini session
- **Job**: Build the local LLM scoring pipeline
- **Paste to it**: The scoring architecture doc
- **What it builds**: Ollama integration, rubric evaluation, scoring API

---

## WORKFLOW: How to Run Agents in Parallel

### Step 1: Fill the Brief (Day 1 — YOU)
- Fill `claude.md` + `SAMPLE_CHALLENGES.md`
- Paste to me (Agent 1)
- I produce: Implementation Plan + API Contract + Agent Task Sheets

### Step 2: Distribute Work (Day 2)
```
YOU reads my Implementation Plan
  │
  ├── Opens NEW Gemini session → pastes "Frontend Task Sheet" → Agent 2 starts
  ├── Opens Claude.ai → pastes "Content Task Sheet" → Agent 3 starts  
  └── Opens NEW Gemini session → pastes "AI Eval Task Sheet" → Agent 4 starts
```

### Step 3: Collect & Integrate (Day 3-5)
- Agent 2 produces UI files → you copy to project
- Agent 3 produces challenge data → you copy to project  
- Agent 4 produces scoring code → you copy to project
- Agent 1 (me) handles integration, bug fixes, wiring

### Step 4: Polish & Deploy (Day 6-7)
- Single agent (me) for final polish
- Deploy to Cloudflare Pages + Fly.io

---

## TOKEN-SAVING RULES

### DO ✅
- Paste ONLY the relevant task sheet to each agent (not the whole plan)
- Point agents to file paths instead of pasting full code
- Use short, decisive prompts: "Build the challenge list page per CONTRACTS.md"
- Kill and restart conversations that get long (>50 messages = context bloat)

### DON'T ❌
- Don't paste the same context to every agent
- Don't ask "can you?" — just tell it what to do
- Don't re-explain what the project is — paste the spec file
- Don't copy-paste code between agents — save to files and point to paths

### PROMPT TEMPLATE FOR NEW AGENTS
```
You are working on [Project Name], a LeetCode-style platform for technical writers.

YOUR ROLE: [Frontend Dev / Content Engineer / AI Dev]

TASK: [specific task]

CONSTRAINTS:
- Tech stack: [relevant stack for this agent]
- Must follow the API contract in CONTRACTS.md
- All code goes in: /Volumes/Work/Technology/TW_scorecard/[subfolder]

REFERENCE FILES (already in the project):
- [list relevant files]

START BUILDING. Do not ask questions.
```

---

## WHAT YOU'LL LEARN FROM THIS WORKFLOW

| Skill | How You Learn It |
|-------|-----------------|
| **AI Agent Orchestration** | You're the PM managing 4 agents |
| **Prompt Engineering** | Writing precise task sheets |
| **System Architecture** | Reviewing and approving the design |
| **API Design** | Understanding contracts between frontend/backend |
| **Local LLM (Ollama)** | Hands-on with Agent 4's output |
| **Frontend (Next.js)** | Reviewing Agent 2's output |
| **Git Workflow** | Merging agent outputs into one codebase |
| **Deployment** | Going live with Cloudflare + Fly.io |

---

## ESTIMATED TIMELINE

| Day | Activity | Agent(s) |
|-----|----------|----------|
| **Day 1** | Fill brief, get implementation plan | You + Agent 1 |
| **Day 2** | Project setup, database, distribute tasks | Agent 1 + You |
| **Day 3** | Frontend pages + Challenge content | Agent 2 + Agent 3 |
| **Day 4** | Frontend continued + AI scoring | Agent 2 + Agent 4 |
| **Day 5** | Integration + wiring everything together | Agent 1 + You |
| **Day 6** | Polish, responsive, dark mode, animations | Agent 1 |
| **Day 7** | Deploy + QA + go live | Agent 1 + You |
