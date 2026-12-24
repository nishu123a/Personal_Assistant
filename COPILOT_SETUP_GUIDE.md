# GitHub Copilot Custom Agent — Setup & Usage Guide

All files for your personalized AI Interview Assistant are now created inside this workspace:

| File | Purpose |
| :--- | :--- |
| [Nishu_Resume_Technical_Facts.md](./Nishu_Resume_Technical_Facts.md) | Complete code-verified fact sheet backing every bullet in `Nishu_kumari_sinha.pdf`, full `Trade-app-api` + `trade-app` + `Mern_eShop-main` internals, honest audit notes, and UST Global JD alignment matrix. |
| [.github/agents/interview-assistant.agent.md](./.github/agents/interview-assistant.agent.md) | Custom GitHub Copilot Agent definition (YAML frontmatter + full instruction set). |
| [.github/copilot-instructions.md](./.github/copilot-instructions.md) | Repo-wide Copilot instructions loaded automatically in every Copilot Chat session. |

---

## Option A — Use in VS Code (Recommended, Fastest!)

1. Open `c:\Users\krnis\Dev\Personal_Assistant` in **VS Code** (with GitHub Copilot Chat extension installed & signed in).
2. Open **Copilot Chat** (`Ctrl+Alt+I`).
3. In the mode/agent dropdown at the bottom of the chat box, select **`interview-assistant`**.
4. **Pick a fast model** in the model selector for minimum latency during real-time sessions (e.g., **Claude Sonnet / GPT-4o / GPT-4.1 / Gemini Flash** — avoid slow deep-reasoning models for rapid-fire conceptual Q&A; switch to a stronger model only for hard System Design or tricky DP coding).
5. Because `Nishu_Resume_Technical_Facts.md` and `resources/project-repos/` are inside the same workspace, the agent can read them instantly, and with `web` / `fetch` tools enabled it can also check live documentation online!
6. **Tip for zero lag:** Start your session by tagging `#file:Nishu_Resume_Technical_Facts.md` once so it stays warm in chat context without the agent having to re-read it on every question.

---

## Option B — Use in GitHub.com (Copilot Spaces — Full Read Access to `github.com/nishu123a`)

1. Go to **GitHub.com → Copilot → Spaces → New Space** (e.g., *"Nishu Interview Assistant"*).
2. Add **Sources**:
   - Upload `Nishu_Resume_Technical_Facts.md`
   - Upload `resources/Nishu_kumari_sinha.pdf`
   - Upload `resources/JD.pdf`
   - Connect your GitHub repositories under `https://github.com/nishu123a`:
     - `trade-app`
     - `Trade-app-api`
     - `Mern_eShop` *(plus any other repos you want it to cite)*
3. Paste the **entire markdown body** (everything below the second `---`) from `.github/agents/interview-assistant.agent.md` into the Space's **Instructions** box.
4. Save — now you can query it from any browser with automatic repo read access!

> **Note:** On GitHub.com Spaces, live web search depends on your Copilot plan/org settings; in VS Code Agent mode, the `web` and `fetch` tools handle live internet lookups directly.

---

## Quick Test Prompts to Verify Setup

Run these 5 prompts right after enabling the agent:
1. **Self-Intro:** *"Tell me about yourself."* *(Verify it covers GM + Boeing OSS/FPQ + TradeApp in natural spoken tone!)*
2. **Boeing Project Deep Dive:** *"Tell me about the most complex project you led at work and how you implemented versioning and workflows."*
3. **UST JD Concept:** *"SOAP vs REST and when would you use Apache CXF?"*
4. **DSA:** *"Given an integer array and target, return indices of two numbers that add up to target."* *(Verify it outputs both Brute Force and Optimal Java code immediately!)*
5. **System Design:** *"Design a real-time stock price streaming and alerting service for 100k concurrent users."*

---

## Important Pre-Interview Action Items Found During Repo Audit

1. **Security Fix:** `resources/project-repos/Mern_eShop-main/routes/payment.js` contains a hardcoded Stripe test secret key — remove it, load from `process.env.STRIPE_SECRET_KEY`, and rotate it in your Stripe Dashboard.
2. **Resume Polish (for future rounds):**
   - Fix `"Kubernates"` → `"Kubernetes"` and `"Rest APIS"` → `"REST APIs"`.
   - Deduplicate bullet #3 under *Software Development Engineer (March 2025 – Present)*.
3. **Minor `Trade-app-api` Audit Notes:** Covered in Section 3.4 of `Nishu_Resume_Technical_Facts.md` (e.g., `SecureRandom` for OTP, optimistic/pessimistic locking on `PortfolioAccount`, Spring Boot `4.1.0` in `pom.xml` vs `3` in `README.md`, Java `21` vs JD `17`).
4. **Gap Refreshers Before UST Global AI Round:** Spend 20 min skimming **SOAP/Apache CXF**, **Angular + RxJS** (`switchMap`, `BehaviorSubject`, `OnPush`), **Oracle SQL** (`FETCH FIRST`, `NVL`, `EXPLAIN PLAN`, `MERGE INTO`), and **AWS equivalents** (EC2/ECS, RDS, ElastiCache, MSK/SQS, S3, Secrets Manager, ALB) — all summarized in Section 5 of `Nishu_Resume_Technical_Facts.md`.
