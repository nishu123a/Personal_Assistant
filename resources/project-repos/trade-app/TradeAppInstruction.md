# TradeApp — Frontend Architecture & Implementation Instructions

## 1. Project Identity & Philosophy

**TradeApp** is an institutional-grade paper trading workstation designed for active traders, quantitative researchers, and market enthusiasts.

- **Backend Integration**: TradeApp connects to the existing Spring Boot microservices backend (`Trade-app-api`).
- **Simulated Liquidity**: Provides simulated order execution with real-time streaming market data.
- **Visual Stance**: TradeApp departs completely from retail fintech SaaS aesthetics (such as Groww, INDmoney, and the existing `trade-x-ui`). Instead, it is built with an **Institutional Pro Terminal / Dark Swiss Modernist** design language inspired by Bloomberg Terminal web modernizations, Linear, and Arc/Raycast command centers.

---

## 2. TradeX vs. TradeApp: Architectural Differentiation

| Dimension | Current `trade-x-ui` | New **TradeApp** |
| :--- | :--- | :--- |
| **Brand** | TradeX | **TradeApp** |
| **Visual Archetype** | Retail SaaS with soft gradients & rounded cards | **Institutional Pro Terminal / Dark Swiss Modernism** |
| **Color System** | Indigo (`#6366f1`), Sky (`#0ea5e9`), Slate (`#0f172a`) | **Obsidian Base (`#07080B`), Carbon Glass (`#0D0F17`), Electric Emerald (`#00F59B`), Cyber Crimson (`#FF3B69`), and Champagne Amber (`#F5A623`)** |
| **Borders & Radii** | Heavy rounded corners (`rounded-2xl`), diffuse drop shadows | **Hairline borders (`border-white/[0.07]`), crisp `rounded-lg` / `rounded-xl`, subtle inner bevels** |
| **Typography** | Generic sans-serif for both labels and numbers | **High-contrast pair**: Geometric sans for UI elements with strict **tabular monospace (`font-mono tabular-nums`)** for all financial figures, quantities, and tickers |
| **Navigation** | Traditional collapsible left vertical sidebar | **Top Horizon Command Bar**: Integrated real-time ticker tape, system telemetry pill, and `Cmd+K` global command palette |
| **Landing Page** | Split hero card, marquee ticker, 3x2 grid, 1-2-3 steps, comparison table, accordion FAQ | **Multi-Pane Interactive Terminal Deck**: Live simulated candlestick cockpit, Level-2 depth/tape simulator, Asymmetric Bento grid, and interactive sector heatmap |
| **Stock Detail / Trading** | Vertical stacked cards | **3-Pane Pro Trading Cockpit**: Left watchlist strip, Center full-height TradingView canvas with crosshair telemetry, Right docked fast order ticket with position sizing |
| **Dashboard** | Simple search bar + 3 vertical list cards | **Bento Command Center**: Live KPI ribbon with delta indicators, interactive sector heatmap, tabbed market movers with inline sparklines, and quick order pad |

---

## 3. Absolute Rules & Principles

### Rule 1 — Backend is the Immutable Source of Truth
The Spring Boot backend (`Trade-app-api`) is complete and deployed.
1. Never modify backend Java code, endpoints, or DTOs to accommodate frontend convenience.
2. Never invent endpoints. If a feature does not exist on the backend, handle it gracefully on the client side or document it.
3. Respect all existing DTO schemas, enum values, validation constraints, and pagination contracts.

### Rule 2 — Tabular Monospace for All Numerical Data
In a professional trading workstation, visual scanning must be immediate and alignment must be exact.
- Always apply `font-mono tabular-nums` to prices, percentages, order amounts, timestamps, quantities, and balances.
- Never render bare numbers without explicit currency or percentage formatting.

### Rule 3 — Real-Time Streaming First
- Stock prices must stream via STOMP WebSocket over `/topic/{symbol}`.
- Whenever a live price tick arrives, the UI badge must briefly glow green (for upward tick) or red (for downward tick) for 400ms without causing full-component re-renders.

---

## 4. Design System Tokens (Obsidian Pro Workstation)

Define in `globals.css`:

```css
:root {
  /* Canvas & Surfaces */
  --trade-void: #07080b;
  --trade-surface: #0d0f17;
  --trade-surface-elevated: #141824;
  --trade-surface-glass: rgba(13, 15, 23, 0.75);

  /* Hairline Borders */
  --trade-border-subtle: rgba(255, 255, 255, 0.07);
  --trade-border-strong: rgba(255, 255, 255, 0.15);

  /* Financial Semantics */
  --trade-emerald: #00f59b;
  --trade-emerald-glow: rgba(0, 245, 155, 0.15);
  --trade-crimson: #ff3b69;
  --trade-crimson-glow: rgba(255, 59, 105, 0.15);
  --trade-amber: #f5a623;
  --trade-cyan: #00d2ff;

  /* Typography */
  --trade-text-primary: #f8fafc;
  --trade-text-secondary: #94a3b8;
  --trade-text-muted: #475569;
}

.light {
  --trade-void: #f8fafc;
  --trade-surface: #ffffff;
  --trade-surface-elevated: #f1f5f9;
  --trade-surface-glass: rgba(255, 255, 255, 0.85);

  --trade-border-subtle: rgba(0, 0, 0, 0.08);
  --trade-border-strong: rgba(0, 0, 0, 0.16);

  --trade-emerald: #059669;
  --trade-emerald-glow: rgba(5, 150, 105, 0.1);
  --trade-crimson: #e11d48;
  --trade-crimson-glow: rgba(225, 29, 72, 0.1);
  --trade-amber: #d97706;
  --trade-cyan: #0284c7;

  --trade-text-primary: #090a0f;
  --trade-text-secondary: #475569;
  --trade-text-muted: #94a3b8;
}
```

---

## 5. Page Specifications

### 5.1 Public Landing Page (`/`)
- **Top Horizon Bar**: Logo `[T//A] TradeApp`, STOMP latency status pill, quick links, and "Launch Terminal" button.
- **Hero Cockpit**: Interactive, working simulated trading workstation in the hero. Users can click stocks, scrub the candlestick chart, and click "Simulate Buy/Sell" to see simulated P&L update live in the browser.
- **Dual-Band Market Ribbon**: High-frequency streaming ticker showing real-time price updates for top stocks.
- **Bento Grid**: Asymmetric modular grid highlighting sub-second streaming, ₹10 Lakhs paper margin vault, TradingView charts, and threshold price alerts.
- **Interactive Sector Heatmap**: Treemap visualization displaying stock performance across sectors (Energy, Tech, Finance, Auto, FMCG).
- **Institutional vs Traditional Matrix**: High-contrast comparison table.
- **Terminal Glassmorphic CTA**: Clean email signup box with one-click terminal access.

### 5.2 Dashboard (`/dashboard`)
- **Executive KPI Strip**: Total Value, Daily P&L ($Δ$ and $%$), Unrealized Return, Available Buying Power with sparklines.
- **Interactive Market Treemap Mini**: Visual sector overview.
- **Tabbed Market Movers**: Top Gainers, Top Losers, Trending Stocks with real-time price ticks and volume bars.
- **Watchlist Quick Bar**: Pinned watchlist stocks with 1-click navigate to terminal.

### 5.3 Pro Trading Workstation (`/terminal/[symbol]`)
- **Header Telemetry**: Stock Symbol, Company Name, Exchange, Sector tag, Live Price with pulse animations, 24h High/Low bar.
- **Left Pane (Quick Watchlist)**: Collapsible sidebar of watchlist stocks with live micro-sparklines.
- **Center Canvas (TradingView Lightweight Charts)**:
  - Candlestick series with volume histogram.
  - Multi-timeframe selector: `1s`, `1m`, `1h`, `D`, `W`, `M`.
  - Range presets: `1D`, `5D`, `1M`, `3M`, `6M`, `1Y`, `5Y`, `All`.
  - Crosshair HUD showing Date, Open, High, Low, Close, Volume.
- **Right Pane (Docked Fast Order Ticket)**:
  - Long / Short toggle.
  - Quick quantity chips: 10, 50, 100, 25% Power, 50% Power, Max.
  - Capital required estimation and buying power validation.
  - Instant order execution with sound/visual feedback.
  - Level-2 Order Book / Depth simulation below order ticket.
- **Bottom Drawer**: Collapsible tabs for "Open Holdings for this Stock" and "Executed Orders".

### 5.4 Portfolio (`/portfolio`)
- **Asset Allocation Visualizer**: Donut / Treemap breakdown of holdings by sector and weight.
- **Holdings Matrix**: High-density table with current price, average cost, quantity, market value, unrealized P&L ($Δ$ and $%$), and 1-click "Liquidate / Sell" action.

### 5.5 Markets Screener (`/markets`)
- Screener with search filtering, sector pills, and sortable columns (Price, Change %, Volume, Market Cap).
- Toggle between Table Matrix view and Compact Card view.

### 5.6 Orders & Transactions (`/orders`, `/transactions`)
- Complete audit trail of executed paper orders with timestamp, side, quantity, price, and execution status.
- Transactions ledger showing cash debits and credits.

### 5.7 Watchlist, Alerts & Notifications (`/watchlist`, `/alerts`, `/notifications`)
- High-density watchlist with instant add/remove.
- Price Alert trigger rule builder (`ABOVE` / `BELOW` threshold price).
- Notification drawer with real-time alert triggers and mark-as-read actions.

---

## 6. Complete API & WebSocket Contract

### HTTP Endpoints
- Base URL: `http://localhost:8080` (or `process.env.NEXT_PUBLIC_API_BASE_URL`)

```text
POST   /api/auth/signup                    -> SignupRequest -> AuthResponse
POST   /api/auth/login                     -> LoginRequest -> AuthResponse
POST   /api/auth/refresh                   -> RefreshRequest -> AuthResponse
POST   /api/auth/logout                    -> LogoutRequest -> 200 OK
GET    /api/users/me                       -> UserResponse
PUT    /api/users/me                       -> UpdateProfileRequest -> UserResponse
POST   /api/users/me/avatar                -> multipart/form-data ("file") -> UserResponse
DELETE /api/users/me/avatar                -> UserResponse
PUT    /api/users/password                 -> ChangePasswordRequest -> 200 OK

GET    /api/stocks                         -> params: page, size, q -> PageResponse<StockResponse>
GET    /api/stocks/search                  -> params: q -> StockResponse[]
GET    /api/stocks/{symbol}                -> StockResponse
GET    /api/market/history/{symbol}        -> params: interval, range, from, to -> CandleResponse[]
GET    /api/market/candle/{symbol}         -> CandleResponse
GET    /api/market/gainers                 -> MarketMoverResponse[]
GET    /api/market/losers                  -> MarketMoverResponse[]
GET    /api/market/trending                -> MarketTrendResponse[]

GET    /api/prices/latest                  -> PriceResponse[]
GET    /api/prices/{symbol}                -> PriceResponse
GET    /api/prices/history                 -> params: symbol, limit -> PriceResponse[]

POST   /api/orders/buy                     -> OrderRequest { symbol, quantity } -> OrderResponse
POST   /api/orders/sell                    -> OrderRequest { symbol, quantity } -> OrderResponse
GET    /api/orders/history                 -> params: page, size -> PageResponse<OrderResponse>

GET    /api/portfolio                      -> PortfolioResponse { summary, holdings }
GET    /api/portfolio/summary              -> PortfolioSummaryResponse
GET    /api/portfolio/holdings             -> HoldingResponse[]
GET    /api/transactions                   -> params: page, size -> PageResponse<TransactionResponse>

GET    /api/watchlist                      -> WatchlistResponse[]
POST   /api/watchlist                      -> { symbol } -> WatchlistResponse
DELETE /api/watchlist/{symbol}             -> 200 OK
GET    /api/alerts                         -> AlertResponse[]
POST   /api/alerts                         -> AlertRequest { symbol, targetPrice, condition } -> AlertResponse
DELETE /api/alerts/{id}                    -> 200 OK
GET    /api/notifications                  -> params: limit -> NotificationResponse[]
GET    /api/notifications/unread-count     -> UnreadCountResponse { count }
PATCH  /api/notifications/{id}/read        -> NotificationResponse
POST   /api/notifications/read-all         -> 200 OK
GET    /api/dashboard                      -> DashboardResponse
```

### STOMP WebSocket Specification
- **Broker URL**: `ws://localhost:8080/ws` (or `wss://`)
- **Destination**: `/topic/{symbol}` (e.g. `/topic/RELIANCE`)
- **Message Payload**:
```typescript
interface PriceResponse {
  symbol: string;
  price: number;
  previousPrice: number;
  changeAmount: number;
  changePercent: number;
  synthetic: boolean;
  timestamp: string;
}
```

---

## 7. Definition of Done
1. Zero TypeScript errors (`npm run typecheck` passes cleanly).
2. All pages render and communicate correctly with `Trade-app-api`.
3. Live STOMP price updates stream smoothly without UI lag or memory leaks.
4. Dark and Light modes both adhere to high-contrast accessibility standards.
5. All financial data is rendered with monospace tabular figures.

