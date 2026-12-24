# Master Prompt: Build "TradeApp" from Scratch

Copy and paste the entire block below into your AI coding assistant (e.g. Claude 3.7 / 3.5 Sonnet, Claude Opus, Antigravity, or Gemini):

```markdown
# MISSION: BUILD "TradeApp" — AN INSTITUTIONAL-GRADE PAPER TRADING FRONTEND IN NEXT.JS

## 1. PROJECT OBJECTIVE & IDENTITY
Build a complete, production-ready, ultra-modern Next.js frontend named **TradeApp** from scratch.
TradeApp is a high-frequency simulated stock trading workstation connecting to an existing Spring Boot backend (`Trade-app-api`).

### CRITICAL MANDATES:
1. **Brand Name**: "TradeApp".
2. **Do NOT Clone TradeX UI**: TradeApp must look and feel completely different from `trade-x-ui`.
   - TradeX uses a generic retail SaaS style with indigo/slate colors and a left vertical sidebar.
   - TradeApp MUST follow an **Institutional Pro Terminal / Dark Swiss Modernist** aesthetic: deep obsidian black (`#07080B`), carbon glass (`#0D0F17`), hairline borders (`border-white/[0.07]`), high-contrast electric emerald (`#00F59B`) and warm amber (`#F5A623`), strict tabular monospace numbers (`font-mono tabular-nums`), and a **Top Horizon Navigation / Floating Command Bar** with a multi-pane trading workstation layout.
3. **Zero Backend Modifications**: The Spring Boot backend is fully implemented and is the absolute source of truth. Never invent endpoints or change DTO shapes.
4. **Strict Completeness**: All features must work end-to-end: Auth, Live STOMP streaming, TradingView candlestick charts, Order execution, Portfolio tracking, Watchlist, Alerts, Notifications, and Search.

---

## 2. TECH STACK
- **Framework**: Next.js 15+ (App Router, React 19, TypeScript strict)
- **Styling**: Tailwind CSS with CSS custom variables for instant dark/light switching
- **Server State**: `@tanstack/react-query` (v5)
- **Client State**: `zustand` (v5) for auth, active chart presets, and quick command dialogs
- **HTTP Client**: `axios` with 401 JWT refresh-token interceptor queue
- **Real-Time Streaming**: `@stomp/stompjs` over native WebSocket (`/ws`)
- **Financial Charting**: `lightweight-charts` (v5)
- **Icons**: `lucide-react`
- **Typography**: Inter / Plus Jakarta Sans for UI + Geist Mono / JetBrains Mono for financial figures

---

## 3. PROJECT DIRECTORY ARCHITECTURE
```text
trade-app/
├── public/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   ├── forgot-password/page.tsx
│   │   │   └── layout.tsx
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx                 # Top Horizon Command Bar + Live Ticker Ribbon
│   │   │   ├── dashboard/page.tsx         # Bento Command Center
│   │   │   ├── terminal/[symbol]/page.tsx # 3-Pane Pro Trading Cockpit
│   │   │   ├── markets/page.tsx           # Institutional Screener & Heatmap
│   │   │   ├── portfolio/page.tsx         # Asset Allocation Treemap & P&L Matrix
│   │   │   ├── orders/page.tsx            # Order History & Execution Audit
│   │   │   ├── transactions/page.tsx      # Ledger & Cash Flow
│   │   │   ├── watchlist/page.tsx         # High-density Watchlist
│   │   │   ├── alerts/page.tsx            # Price Alert Rule Builder
│   │   │   ├── notifications/page.tsx     # Streamlined Notification Center
│   │   │   └── profile/page.tsx           # Profile & Security Settings
│   │   ├── (public)/
│   │   │   ├── page.tsx                   # All-new Landing Page
│   │   │   ├── about/page.tsx
│   │   │   ├── privacy/page.tsx
│   │   │   └── terms/page.tsx
│   │   ├── globals.css                    # Obsidian design tokens & animations
│   │   ├── providers.tsx                  # React Query & Theme Provider
│   │   └── layout.tsx                     # Root layout
│   ├── components/
│   │   ├── command/
│   │   │   └── command-palette.tsx        # Cmd+K Quick Search & Action Modal
│   │   ├── layout/
│   │   │   ├── horizon-navbar.tsx         # Minimalist Top Bar with system telemetry
│   │   │   ├── ticker-ribbon.tsx          # Real-time streaming market ribbon
│   │   │   └── footer.tsx                 # Monospaced architectural footer
│   │   ├── terminal/
│   │   │   ├── candlestick-canvas.tsx     # Lightweight-charts with custom telemetry
│   │   │   ├── fast-order-ticket.tsx      # Pro Buy/Sell order form with position sizing
│   │   │   ├── depth-tape-simulator.tsx   # Simulated Level-2 order book & tape
│   │   │   └── symbol-quick-strip.tsx     # Collapsible quick-switch watchlist strip
│   │   ├── landing/
│   │   │   ├── terminal-hero.tsx          # Interactive command center hero
│   │   │   ├── bento-grid.tsx             # Asymmetric capability bento
│   │   │   ├── sector-heatmap.tsx         # Market performance treemap preview
│   │   │   ├── comparison-matrix.tsx      # Terminal vs Traditional broker
│   │   │   └── terminal-cta.tsx           # Minimalist dark glass CTA
│   │   └── ui/                            # Atomic buttons, inputs, modals, toasts, tabs
│   ├── services/
│   │   ├── api-client.ts                  # Axios client with JWT auto-refresh
│   │   ├── market-stream.ts               # STOMP WebSocket client
│   │   └── index.ts                       # Service methods matching all backend endpoints
│   ├── hooks/
│   │   ├── use-live-prices.ts             # STOMP hook with automatic reconnect
│   │   ├── use-market-data.ts
│   │   ├── use-portfolio-data.ts
│   │   └── use-keyboard-shortcuts.ts      # B (Buy), S (Sell), / (Search), Esc
│   ├── store/
│   │   ├── auth.store.ts                  # Access/Refresh token & user profile
│   │   ├── terminal.store.ts              # Active symbol, timeframe, drawing tools
│   │   └── theme.store.ts                 # Obsidian dark (default) vs Minimal light
│   ├── lib/
│   │   └── utils.ts                       # Currency, percentage, and date formatters
│   └── types/
│       └── api.types.ts                   # Complete TypeScript types matching Spring DTOs
```

---

## 4. DESIGN SYSTEM SPECIFICATION (OBSIDIAN PRO THEME)

Configure `src/app/globals.css`:
- **Canvas Base**: Void Black `#07080B` (Dark) / Pure Chalk `#F8FAFC` (Light).
- **Cards & Surfaces**: Carbon Glass `#0D0F17` with subtle inner reflection and 1px border `rgba(255,255,255,0.07)`.
- **Accent Emerald**: `#00F59B` (for positive P&L, Buy actions, Live indicators).
- **Accent Crimson**: `#FF3B69` (for negative P&L, Sell actions).
- **Accent Cyber-Amber**: `#F5A623` (for alerts, warnings, synthetic badges).
- **Typography Rule**:
  - Headings & Labels: `font-sans` with tight tracking (`tracking-tight`).
  - ALL numbers, stock symbols, currency amounts, percentages, quantities: `font-mono tabular-nums`.
- **Micro-Animations**:
  - Live price ticks must momentarily glow green/red (`transition-colors duration-400`).
  - Tactile button press (`active:scale-[0.98] transition-transform`).

---

## 5. LANDING PAGE OVERHAUL (DO NOT USE TRADEX LAYOUT)
Design a fresh, high-impact public landing page (`src/app/(public)/page.tsx`):
1. **Top Horizon Bar**: TradeApp logo `[T//A]`, live engine status badge (`STOMP Stream Active`), Navigation links (`Terminal`, `Markets`, `Features`, `Docs`), and `Launch App` button.
2. **Hero: The Pro Workstation Cockpit**:
   - Headline: *"The Institutional Paper Trading Workstation"*.
   - Subhead: *"Practice execution speed, stress-test complex strategies, and stream tick-by-tick market data with ₹10,00,000 in simulated capital."*
   - Interactive Live Demo Cockpit: An embedded, working demo of the trading workstation with live simulated candlesticks, order book tape, and 1-click test trades that calculate real-time P&L in the browser.
3. **Dual-Band Market Tape**: High-frequency streaming ticker showing real Indian market indices and gainer/loser movements.
4. **Bento Grid of Capabilities**:
   - Institutional Candlestick Engine (sub-second candles, multi-timeframe).
   - Instant Virtual Liquidity (₹10 Lakhs zero-risk paper portfolio).
   - Real-time Alert Webhooks (condition-triggered server-side alerts).
   - Zero-Friction Sandbox (instant account creation without broker KYC).
5. **Interactive Sector Heatmap**: Visual treemap displaying top gainers and losers by sector.
6. **Command Matrix Comparison**: Tabular breakdown contrasting TradeApp's sub-second streaming against legacy delayed paper trading platforms.
7. **Minimalist Terminal CTA & Monospaced Footer**.

---

## 6. PRO TRADING WORKSTATION (`/terminal/[symbol]`)
Re-architect the stock detail page into a multi-pane pro workstation:
- **Top Telemetry Bar**: Stock Symbol, Company Name, Exchange, Sector tag, Live Price with pulse animations, 24h High/Low bar.
- **Left Pane (Quick Watchlist & Ticker Strip)**: Collapsible list of watchlist stocks with live micro-sparklines and quick-switch capabilities.
- **Center Canvas (Lightweight-Charts Candlestick Engine)**: Integrated timeframes (`1s`, `1m`, `1h`, `D`, `W`, `M`), range presets (`1D`, `5D`, `1M`, `3M`, `6M`, `1Y`, `5Y`, `All`), volume histogram below candles, crosshair HUD displaying Date, Open, High, Low, Close, Volume on mouse hover.
- **Right Pane (Docked Fast Order Ticket)**: Buy (Long) / Sell (Short) segmented selector, instant quantity presets (`10`, `50`, `100`, `Max Available`), total required capital calculator with real-time portfolio buying power indicator, instant execute button with tactile feedback, and simulated Order Book / Depth ladder below order ticket.
- **Bottom Drawer**: Switchable tabs: `Current Holding for this Stock` and `Order History`.

---

## 7. BACKEND API CLIENT & WEBSOCKET ENGINE

### `src/services/api-client.ts`
- Base URL: `process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080"`.
- Intercept every request to append `Authorization: Bearer <accessToken>` from `localStorage` (`tradeapp_access_token`).
- Intercept 401 errors:
  - Queue concurrent requests while calling `POST /api/auth/refresh` with `refreshToken`.
  - Update stored tokens on success and replay failed requests.
  - If refresh fails, clear tokens and dispatch `tradeapp:unauthorized`.

### `src/services/market-stream.ts` (WebSocket / STOMP)
- Broker URL: `ws://localhost:8080/ws` (or `wss://` based on protocol).
- Use `@stomp/stompjs` `Client`.
- Method `subscribe(symbol: string, callback: (price: PriceResponse) => void): () => void`.
- Subscribes to destination `/topic/${symbol.toUpperCase()}`.
- Manages connection lifecycle and auto-reconnect with exponential backoff.

---

## 8. STEP-BY-STEP IMPLEMENTATION ROADMAP

Follow this sequence:
1. **Setup & Tokens**: Configure `globals.css` with the Obsidian palette and define `api.types.ts` with all DTO interfaces.
2. **Core Services & State**: Build `api-client.ts`, all API service endpoints, `market-stream.ts`, and Zustand stores (`auth`, `theme`, `terminal`).
3. **Shell & Navigation**: Build `HorizonNavbar` with live ticker ribbon and `Cmd+K` command palette. Build Auth layout and pages (`/login`, `/register`, `/forgot-password`).
4. **Landing Page**: Build `TerminalHero` with interactive paper trading demo, `BentoGrid`, `SectorHeatmap`, and `ComparisonMatrix`.
5. **Dashboard & Markets**: Implement `/dashboard` with summary cards and live movers. Implement `/markets` screener with search and pagination.
6. **Pro Trading Workstation**: Implement TradingView Lightweight Charts candlestick component with custom tooltips, `FastOrderTicket`, and Level-2 Depth simulator.
7. **Portfolio, Orders, Watchlist & Alerts**: Build holdings and transactions tables with P&L color logic. Build alert creation dialog and notification bell badge.
8. **Verification & Testing**: Verify zero TypeScript compiler errors (`npm run typecheck` or `tsc --noEmit`). Ensure live STOMP ticks update prices smoothly.

Proceed with creating the project files!
```

