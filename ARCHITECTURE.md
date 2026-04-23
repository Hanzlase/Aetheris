# Aetheris — Architecture & Roadmap

## Purpose
Aetheris is an autonomous coding agent that converts natural language into **fully functional, tested, and containerized backend endpoints**.

Core goals:
- Generate production-ready backend endpoints (FastAPI) from natural language.
- Validate via automated tests.
- Package and execute generated services in an isolated sandbox (Docker + Node SDK).
- Provide a modern GUI for orchestration, run history, artifacts, and debugging.

## High-level System Overview
### Components
1. **Frontend / GUI (Next.js + Tailwind + Framer Motion)**
   - Primary interface for prompts, runs, artifacts, logs, diffs, approvals, environments.
   - Theme: **Abyssal Glacier** with strict **Bento Grid** layout.

2. **Agent Logic & API (Python + FastAPI + LangGraph)**
   - Orchestrates multi-step development flows.
   - Routes subtasks to specialized LLMs.
   - Manages state, tool execution, artifacts, and approvals.

3. **Generated Code Sandbox (Node.js + Docker SDK)**
   - Builds and runs generated code inside containers.
   - Collects build logs, runtime output, test results.
   - Exposes a controlled interface to the agent API.

4. **Database (neon.tech Serverless Postgres)**
   - Stores runs, prompts, state snapshots, generated artifacts metadata, feedback, and evaluation metrics.

### Data Flow (simplified)
1. User submits a request in GUI.
2. GUI calls Agent API (`backend`) to create a run.
3. LangGraph pipeline:
   - Plan → scaffold → implement → test → debug loop → containerize → persist artifacts.
4. Sandbox builds/tests generated code in Docker.
5. Results + artifacts stored (DB) and presented in GUI.

## Multi-Agent LLM Routing Strategy (Free Models)
We use a router inside LangGraph to delegate tasks:

- **Main Brain (Planning + Workflow control)**: *Llama 3.3 70B Instruct*
  - Decomposition, routing decisions, guardrails, approvals, and overall run leadership.

- **Code Generator (Scaffolding & Building)**: *Qwen3 Coder 480B A35B*
  - Creates/updates source files, Dockerfiles, tests, and infrastructure.

- **Debugger (Self-correcting loop)**: *Qwen3 Coder 480B A35B*
  - Interprets fail logs, stack traces, and iterates on fixes until green.

- **JSON / Structured Output Enforcer**: *gpt-oss-120b*
  - Enforces strict JSON schemas for graph state, tool outputs, and parsing.

### Routing Principles
- Prefer deterministic structured outputs at graph boundaries.
- Keep prompts minimal and role-specific.
- Capture every model output as an artifact for auditability.

## Roadmap
### Phase 0 — Prompt Zero (this step)
- Create baseline repo structure.
- Establish frontend theme scaffolding.
- Stand up FastAPI skeleton and Next.js boilerplate.
- Define config foundations (formatting, env templates, containers later).

### Phase 1 — Run Lifecycle + State
- Implement core entities: Run, Step, Artifact, LogEvent.
- Create DB schema (migrations) for Neon.
- Add API endpoints for creating runs, streaming logs, listing artifacts.

### Phase 2 — LangGraph MVP
- Graph nodes: plan → generate → test → debug → package.
- Strict JSON state schema.
- Pluggable model routing and prompt templates.

### Phase 3 — Sandbox Execution
- Node service wraps Docker SDK.
- Build/run/test pipelines with guarded mounts/timeouts.
- Artifact capture (tarball, logs, junit).

### Phase 4 — GUI (Bento Grid)
- Runs dashboard, run details, artifact viewer, diff viewer, test report panel.
- Approval gates for risky filesystem/container operations.

### Phase 5 — Hardening
- Policy controls, rate limiting, secrets hygiene.
- Caching, evaluation harness, regression tests.

## Coding Standards
- Modularity and strong typing.
- Comments only for non-obvious decisions.
- Production readiness: validation, error handling, tests.

## Theme: Abyssal Glacier (UI constraints)
- Base: #0A0F1C (+ slate/midnight variants)
- Accents: blue/cyan/teal gradients for borders and active states
- Subtle glassmorphism panels with crisp shadows
- Strict Bento Grid layout
