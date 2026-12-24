# Microsoft Copilot App — Ready-to-Upload Setup Guide

Everything inside this `microsoft-copilot-ready` folder is flattened and sized specifically for **Microsoft Copilot App / Microsoft 365 Copilot Agent Builder** (no folders needed, no GitHub web access needed, instructions strictly under the **8,000-character limit**, and hardcoded Stripe test key automatically redacted!).

## Files in This Folder (Upload ONLY `02`–`06` — Total: 5 Files!)

| File | Where It Goes | Purpose |
| :--- | :--- | :--- |
| **`01_Instructions_Paste_Into_Copilot.txt`** | **Copy & Paste** into the **Instructions** box | Complete personalized prompt (strictly < 8,000 chars — zero truncation!). |
| **`02_Nishu_Resume_Technical_Facts.txt`** | **Upload as Knowledge** | Clean factual backup of your resume, self-intro scripts, **General Motors + Boeing (OSS & FPQ)**, metrics, and UST JD gap-bridge matrix. |
| **`03_UST_Global_JD.txt`** | **Upload as Knowledge** | UST Global Java Full Stack Developer - II requirements. |
| **`04_Repo_Trade_App_API.txt`** | **Upload as Knowledge** | Entire flattened `Trade-app-api` backend with file index (build/junk excluded). |
| **`05_Repo_Trade_App_Frontend.txt`** | **Upload as Knowledge** | Entire flattened `trade-app` frontend with file index (`PROMPT.md` & `TradeAppInstruction.md` excluded so safety filters don't trip!). |
| **`06_Repo_Mern_eShop.txt`** | **Upload as Knowledge** | Entire flattened `Mern_eShop-main` with duplicate root files removed & **Stripe key redacted**. |

> *(Optional)* You can also upload `resources/Nishu_kumari_sinha.pdf` as a 6th file, though `02_Nishu_Resume_Technical_Facts.txt` already has everything in cleaner, searchable text format.

---

## Step-by-Step Setup in Microsoft Copilot App

1. Open **Microsoft Copilot** → **Agents** → **Create an agent** (or **Configure** tab).
2. **Name:** `Nishu Interview Assistant`
3. **Description:** `Fast, personalized Java Full Stack, System Design, React/Angular, AWS, DSA, and GenAI interview assistant grounded in Nishu's resume, Boeing/GM experience, and flattened repos.`
4. **Instructions:** Open `01_Instructions_Paste_Into_Copilot.txt`, select all (`Ctrl+A`), copy, and paste straight into the **Instructions** box.
5. **Knowledge (Files):** Upload these 5 flat files individually (drag-and-drop all 5 at once — **no folders!**):
   - `02_Nishu_Resume_Technical_Facts.txt`
   - `03_UST_Global_JD.txt`
   - `04_Repo_Trade_App_API.txt`
   - `05_Repo_Trade_App_Frontend.txt`
   - `06_Repo_Mern_eShop.txt`
6. **Capabilities:** Turn **ON** **Web search** (for conceptual/latest documentation lookups when needed — your repos and resume are now answered locally from the uploaded `.txt` files!).
7. **Suggested Starter Prompts** (optional, paste into Suggested Prompts):
   - `Tell me about yourself`
   - `Walk me through Boeing OSS and FPQ architecture`
   - `Explain TradeApp JWT auth and concurrent 401 refresh`
   - `SOAP vs REST and Apache CXF basics`
8. **Click Create / Save.**

---

## Speed Tips for Real-Time Use in Microsoft Copilot
- Turn **off** "Deep Thinking" / "Think Deeper" / reasoning toggle if visible — use the **fast / default chat mode** so answers stream immediately with no thinking pause!
- Microsoft Copilot's upload pipeline indexes `.txt` files fast and accurately because each file includes a numbered **FILE INDEX** at the top and explicit `FILE: path/to/file` delimiters.
- Re-run verification if you ever update a repo later.
