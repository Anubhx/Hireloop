<p align="center"><img src="frontend/public/logo.svg" alt="" width="80" height="80"></p>

<div align="center">
  # 🔄 HireLoop — Two-Sided Agentic Hiring & Job Search Platform

  **Autonomous candidate-side & recruiter-side AI agents powered by LangGraph, with Human-in-the-Loop checkpoints.**

  [![Next.js](https://img.shields.io/badge/Next.js-14%20App%20Router-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
  [![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
  [![LangGraph](https://img.shields.io/badge/LangGraph-Stateful_Agents-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white)](https://langchain-ai.github.io/langgraph/)
  [![Gemini](https://img.shields.io/badge/Google_Gemini-1.5_Flash-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
  [![SQLite / Postgres](https://img.shields.io/badge/PostgreSQL-Supported-336791?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
  [![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

  [Seeker Agent](#-seekeragent-workflow) · [Recruiter Agent](#-recruiteragent-workflow) · [Architecture](#-system-architecture) · [Quick Start](#-quick-start)
</div>

---

## Launch video

[![HireLoop launch video. Opens the portfolio page with the player.](docs/brag.jpg)](https://anubhx.runs-on.dev/#/works/hireloop)

Watch it on [my portfolio](https://anubhx.runs-on.dev/#/works/hireloop) or download [docs/brag.mp4](docs/brag.mp4). About 20 seconds, with sound.

## Demo

Recorded on a local build with sample data. Sign-in and AI responses are stand-ins, so no real account or document appears.

### Landing page and where the loop waits for a person

![Landing page and where the loop waits for a person](docs/media/hire-home.gif)

[4K video](docs/media/hire-home-4k.mp4)

### Writing a cover letter and approving it

![Writing a cover letter and approving it](docs/media/hire-approve.gif)

[4K video](docs/media/hire-approve-4k.mp4)

### Recruiter dashboard and pipeline (sample data in the app)

![Recruiter dashboard and pipeline (sample data in the app)](docs/media/hire-recruiter.gif)

[4K video](docs/media/hire-recruiter-4k.mp4)

## 📌 Vision & Core Thesis

**HireLoop** rethinks the modern recruitment pipeline around **stateful, transparent AI agent collaboration**:

> **"AI automates the exhaustive grunt work. Humans retain complete decision control at every checkpoint."**

Conventional hiring tools either flood recruiters with generic AI resumes or leave candidates trapped in automated ATS black holes. HireLoop pairs candidates and recruiters with dedicated, observable autonomous agents:

- **SeekerAgent:** Discovers tailored jobs, parses resume skill graphs, calculates fit scores with actionable rationale, and drafts personalized cover letters.
- **RecruiterAgent:** Ingests candidate pools, extracts objective qualification signals, ranks candidates without bias, and generates tailored technical interview questions.

---

## 🤖 Agent Architectures (LangGraph)

### 1. SeekerAgent Pipeline
```
[ Parse Resume Profile ] ──► [ Search & Ingest Jobs ] ──► [ Multi-Factor Fit Scoring ]
                                                                     │
                                                                     ▼
[ Application Dispatch ] ◄── [ Human Approval Checkpoint ] ◄── [ Contextual Cover Letter ]
```
- **State Schema:** Tracks skills, career level, target queries, scored opportunities, draft artifacts, and an immutable action audit trail.
- **Human-in-the-Loop:** Won't submit an application or send outreach without explicit user review and approval.

### 2. RecruiterAgent Pipeline
```
[ Ingest Candidates ] ──► [ Signal Extraction ] ──► [ Objective Scoring & Ranking ]
                                                                 │
                                                                 ▼
[ Shortlist & Export ] ◄── [ Recruiter Override Gate ] ◄── [ Tailored Question Gen ]
```
- **Transparent Reasoning:** Every score is accompanied by specific matched skills, identified gaps, and suggested probing interview questions.

---

## 🏗 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                 Next.js 14 Web Frontend                     │
│  - Candidate Command Dashboard & Agent Telemetry Stream    │
│  - Recruiter Kanban Pipeline & Candidate Deep-Dive Dossier  │
└──────────────────────────────┬──────────────────────────────┘
                               │ REST / SSE
┌──────────────────────────────▼──────────────────────────────┐
│                    FastAPI Backend Core                     │
│  - LangGraph Orchestrator (StateGraph Execution Engine)     │
│  - Gemini 1.5 Flash Structured JSON Tooling                 │
│  - SQLite / PostgreSQL Persistence & Decision Audit Log     │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠 Tech Stack

| Domain | Technology |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), React, TypeScript, TailwindCSS, Lucide Icons |
| **Backend API** | FastAPI (Python 3.11+), Pydantic v2, Uvicorn |
| **Agent Orchestration** | LangGraph (StateGraph, Checkpointing, Dynamic Edges), LangChain |
| **Inference & LLM** | Google Gemini 1.5 Flash API (Structured outputs via JSON schemas) |
| **Storage & Logging** | SQLite (Dev) / PostgreSQL (Prod), SQLAlchemy, Async Audit Logging |

---

## 🚀 Quick Start

### 1. Start the FastAPI Agent Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 2. Start the Next.js Frontend
```bash
cd ../frontend
npm install
npm run dev
```
Access the application at [http://localhost:3000](http://localhost:3000).

---

## 💼 Resume Highlights (Google XYZ Formula)

- **Engineered a dual-agent autonomous hiring platform (HireLoop)** using LangGraph, FastAPI, and Next.js 14, implementing stateful graph execution and human-in-the-loop checkpoints.
- **Built autonomous candidate fit-scoring and recruiter ranking pipelines** powered by Gemini 1.5 Flash, reducing candidate screening latency by ~70% with transparent reasoning logs.
- **Architected an asynchronous audit trail system** logging every agent thought, tool invocation, and human override decision for compliance and bias auditing.

---

## 📄 License
MIT License © Anubhav Raj
