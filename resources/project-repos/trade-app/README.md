# TradeApp — Institutional-Grade Paper Trading Workstation

TradeApp is a completely redesigned frontend for the `trade-x` ecosystem. It connects directly to the existing Spring Boot microservices backend (`Trade-app-api`), featuring a dark Swiss-modernist / Bloomberg-style terminal aesthetic (`Obsidian Pro`), sub-second STOMP price streaming, and a multi-pane trading workstation.

---

## ⚡ Quick Start

### 1. Prerequisites
- **Node.js**: v20+ recommended
- **Backend**: Ensure `Trade-app-api` is running on `http://localhost:8080`

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Check `.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
NEXT_PUBLIC_WS_BASE_URL=ws://localhost:8080/ws
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Typecheck & Build
```bash
npm run typecheck
npm run build
```

---

## 📁 Key Documentation Files

- **`TradeAppInstruction.md`**: The exhaustive technical design specification, backend contract reference, and page-by-page implementation details.
- **`PROMPT.md`**: Master prompt to pass to Claude Opus, Antigravity, or other AI assistants to scaffold and build remaining pages from scratch.

---

## 🛠️ Tech Stack
- **Framework**: Next.js 16 (App Router, React 19)
- **Styling**: Tailwind CSS v4 with Obsidian Pro custom tokens
- **Data Fetching**: `@tanstack/react-query` v5
- **Client State**: `zustand` v5
- **HTTP Client**: `axios` with 401 JWT automatic token refresh
- **Real-Time Stream**: `@stomp/stompjs` WebSocket
- **Charting**: `lightweight-charts` v5
- **Icons**: `lucide-react`

