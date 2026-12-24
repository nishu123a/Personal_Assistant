# Nishu Kumari Sinha — Complete Resume & Codebase Technical Fact Sheet

> **Purpose:** Single source of truth backing every claim in `resources/Nishu_kumari_sinha.pdf`, cross-verified against the actual source code in `resources/project-repos/` (`Trade-app-api`, `trade-app`, `Mern_eShop-main`) and the target JD (`resources/JD.pdf` — **UST Global, Java Full Stack Developer - II**, Job ID `70191`).
>
> **For the Copilot Agent:** Cite facts from this file directly in first-person human tone. Never invent classes, endpoints, metrics, or technologies not listed here or in the attached repositories. Where a repo differs from a resume bullet or doc, follow the **Honest Audit & Framing Notes** below so the candidate is never contradicted by her own code.

---

## 1. Candidate Profile Summary

| Field | Verified Value |
| :--- | :--- |
| **Full Name** | Nishu Kumari Sinha |
| **Phone** | +91 9297568220 |
| **Email** | krnishu00@gmail.com |
| **GitHub** | https://github.com/nishu123a |
| **Current Location** | Bangalore, India |
| **Current Employer** | QualityAI Pvt Ltd (July 2024 – Present) — Client engagements: **General Motors** (first ~8–10 months) & **Boeing** (OSS / FPQ, remainder to Present) |
| **Total Experience** | ~2.5 years as of Dec 2026 (July 2024 – Present) — Software Developer (Jul 2024 – Feb 2025), Software Development Engineer (Mar 2025 – Present) |
| **Education** | B.Tech in Information Technology, School of Engineering, Cochin University of Science and Technology (CUSAT), Kochi, Kerala (Jul 2019 – Apr 2023) |
| **Certifications** | Tricentis Tosca Automation Specialist (AS1, AS2, TDS1, AE1); Tricentis Tosca Product Consultant |
| **Target Role** | UST Global — Java Full Stack Developer - II (Lateral Hiring, AI Interview Round) |

### Listed Technical Skills (from Resume)
- **Languages:** C++, Java, JavaScript (ES6+), HTML, CSS *(also TypeScript in experience & `trade-app`)*
- **Frameworks / Technologies:** React.js, Tailwind CSS, Spring Boot *(plus Next.js 16, Express.js, Node.js, Spring Cloud in experience/projects)*
- **Tools / Testing:** Docker, Kubernetes *(note: spelled "Kubernates" on resume — fix on next revision)*, Playwright, Spring MVC, Git, CI/CD Integration, Unit Testing, SAP Fiori, Jira
- **Miscellaneous:** DSA, Webpack, Maven, Integration Testing, Testing & Debugging, API Integration, REST APIs, Agile, Scrum, SDLC, AI-Based Solutions

---

## 1.5 Self-Introduction ("Tell Me About Yourself") — Ready-to-Speak Scripts

> **Use verbatim or lightly adapt** when the interviewer asks *"Introduce yourself"*, *"Walk me through your background"*, or *"Tell me about your experience"*.

### Standard Version (~60–75 seconds — Best for UST Global / Lateral Java Full Stack Rounds)
> "Hi, I'm **Nishu Kumari Sinha**, a Java Full Stack Software Development Engineer with **QualityAI Pvt Ltd**, where I've been working since **July 2024** after graduating with a **B.Tech in Information Technology from CUSAT** in 2023.
>
> In my current role at QualityAI, I spent my first **8 to 10 months working with General Motors**, where I migrated **ArcGIS authentication from the frontend to the backend** and rolled out **JWT, OAuth2, and Auth0 SSO** across three enterprise applications, along with several feature enhancements.
>
> After that, I moved to **Boeing**, where I work on a large B2B platform called **One Stop Shop (OSS)**. It brings together multiple independent applications—built across **React with Spring Boot** and **React with .NET**—inside a unified **React + Spring Boot shell**, communicating both synchronously and asynchronously. While I've enhanced features across most of those apps, my flagship ownership has been leading **end-to-end development and deployment of First Pass Quality Check (FPQ)**—a pre-release stakeholder checklist platform with role-based access, **template and checklist versioning using composite primary keys**, **rich-text questions with attachments**, optional self-review plus multiple peer reviewers, and a **Pass/Fail/NA workflow engine**.
>
> Outside work, I also built **TradeApp**, a self-contained real-time paper trading platform using **Java, Spring Boot microservices, Kafka, Redis, PostgreSQL, WebSockets, Docker, and Next.js/React**, deployed via **GitHub Actions** and **Nginx**. I'm really excited about this **Java Full Stack Developer – II** role at **UST Global** because it aligns directly with my hands-on experience across Spring Boot microservices, React/TypeScript, relational databases, security, CI/CD, and GenAI developer workflows."

### Short Version (~30 seconds — Best for Rapid AI Interview Round Openers)
> "I'm **Nishu Kumari Sinha**, a Java Full Stack Engineer at **QualityAI Pvt Ltd** since July 2024. I started on **General Motors**, migrating **ArcGIS auth** to the backend and implementing **JWT, OAuth2, and Auth0 SSO** across three apps. Since then, I've been with **Boeing** on their **One Stop Shop (OSS)** B2B platform, leading end-to-end development and deployment of **First Pass Quality Check (FPQ)**—a versioned, multi-reviewer quality checklist app built with React and Spring Boot. Outside work, I built **TradeApp**, an event-driven microservices paper trading platform using Spring Boot, Kafka, Redis, PostgreSQL, WebSockets, and Docker."

---

## 2. Work Experience — Technical Deep Dive & Talking Points

> **Note:** Company work repositories (`QualityAI Pvt Ltd`, **General Motors**, **Boeing**) are proprietary and NOT attached locally. Use the verified client details and resume claims below without inventing proprietary table/column names, secrets, or unverified metrics.

### 2.0 Client Engagement Timeline at QualityAI Pvt Ltd (Jul 2024 – Present)

| Period | Client | Key Ownership |
| :--- | :--- | :--- |
| **First ~8–10 months** *(Jul 2024 – ~Mar/Apr 2025)* | **General Motors (GM)** | Migrated **ArcGIS authentication** from frontend to backend; implemented **JWT, OAuth2, and Auth0 SSO** across **3 enterprise applications**; delivered smaller feature enhancements. |
| **Remainder to Present** *(~Apr 2025 – Present)* | **Boeing** | Feature enhancements across **One Stop Shop (OSS)** multi-app B2B platform; **lead & end-to-end owner** (development + deployment) of **First Pass Quality Check (FPQ)** — pre-release quality checklist system. |

---

### 2.0.1 Boeing Engagement — One Stop Shop (OSS) & First Pass Quality Check (FPQ)

#### One Stop Shop (OSS) — Platform Architecture
- **What it is:** A B2B enterprise platform integrating **multiple independent applications** (each with its own dedicated frontend and backend) under a **single unified Shell** application.
- **Tech Stack Across OSS:**
  - **Shell Application:** **React + Spring Boot** (acts as the unified entry point/navigation/host experience).
  - **Integrated Sub-Applications:** Heterogeneous stack — some **React + Spring Boot**, some **React + .NET** (ASP.NET).
- **Inter-Application Communication:**
  - **Synchronous:** Direct REST/HTTP API calls between services when immediate responses are needed (e.g., validation, lookups, real-time data).
  - **Asynchronous:** Event/message-based communication for decoupled cross-app updates and workflows without tight temporal coupling.
- **Nishu's Role in OSS:** Contributed **feature enhancements across most of the OSS applications**, navigating both Spring Boot and .NET-integrated workflows inside the shared shell.

#### First Pass Quality Check (FPQ) — Flagship Ownership (Led End-to-End Dev & Deployment)
- **Business Purpose:** Enables **Boeing stakeholders** to create, manage, and review structured **quality checklists before releasing any product**.
- **User Roles (RBAC):**
  - **FPQ Admin:** Creates and manages multiple reusable **Checklist Templates**.
  - **Normal User:** Uses published Checklist Templates to create and work through **Actual Checklists** for product releases.
- **Reviewer Model:**
  - Optional **Self Reviewer** (a checklist may or may not have one).
  - **Multiple Peer Reviewers** (many-to-many / multi-reviewer assignment).
- **Hierarchical Domain Structure:**
  ```
  Checklist / Checklist Template (Versioned — Composite Primary Key)
   └── Sections (1..N)
        └── Topics (1..N)
             └── Questions (1..N)  ← Rich-text / real-time editor + embedded attachments
  ```
- **Rich-Text Questions & Attachments:**
  - Questions are **not plain text fields** — they use **real-time rich-text editors** supporting formatted content and **file/media attachments** directly associated with each question.
  - *Interview talking points if probed:* Handling structured rich-text payloads (HTML/JSON/Delta), sanitizing HTML against **XSS** on save/render, storing attachment binaries externally/blob storage with metadata references in DB, and managing concurrent/real-time editor state cleanly.
- **Evaluation & Complex Multi-Scenario Workflow:**
  - Reviewers evaluate every question as **Pass**, **Fail**, or **NA (Not Applicable)**.
  - Drives a **complex workflow state machine** handling distinct business scenarios (e.g., checklist with vs. without a self-reviewer, single vs. multiple peer reviewers signing off, handling `Fail` conditions/rework loops vs. `Pass`/`NA` completion criteria, gating product release readiness).
- **Versioning via Composite (Complex) Primary Key:**
  - Both **Checklist Template** and **Actual Checklist** support **document versioning** — creating a duplicate snapshot version of the full document hierarchy to preserve historical auditability without mutating earlier released versions.
  - Implemented using a **composite (complex) primary key** (conceptually `(document_id, version_number)` — in JPA/Hibernate implemented via `@EmbeddedId` + `@Embeddable` or `@IdClass`, implementing `Serializable`, `equals()`, and `hashCode()`).
  - **Why composite PK & great follow-up points:**
    - Naturally enforces uniqueness per `(document, version)` at the database level and groups versions logically in the index.
    - Trade-off to discuss like a senior engineer: child tables (`Section`, `Topic`, `Question`, reviewer mappings) must either reference the composite FK (`(id, version)`) or use surrogate IDs with a composite FK — and mutating nested children during version cloning requires carefully deep-copying sections, topics, questions, and attachment links inside a single **`@Transactional`** boundary.
    - Great tie-in for **Oracle SQL / PostgreSQL** questions (composite PKs, foreign keys, indexing leading column, transaction integrity) and **Hibernate/JPA** questions (`@EmbeddedId` vs `@IdClass`, `equals`/`hashCode`, `@MapsId`).
- **End-to-End Delivery:** Owned **requirements → backend & frontend development → workflow & versioning design → testing → deployment** for FPQ.

*(Honest note: Keep proprietary Boeing internal details abstract — never invent exact table names, cloud vendor specifics, broker product names, or user counts for OSS/FPQ that weren't explicitly stated.)*

---

### 2.1 Software Development Engineer — QualityAI Pvt Ltd (March 2025 – Present, Bangalore)

> *Client context: Transitioned from **General Motors** (first ~8–10 months) into **Boeing** (**One Stop Shop / OSS** & leading **FPQ** end-to-end).*

#### Resume Bullet 1:
> *Engineered responsive interfaces for customer accounts, billing, payments, documents, and market insights within the Constellation dashboard, improving user experience across five key functional areas.*

- **5 Functional Areas Covered:**
  1. Customer Accounts (account overview, profile/settings, account workflows)
  2. Billing (invoices, balance summaries, billing history)
  3. Payments (payment flows, status tracking)
  4. Documents (document access, structured views)
  5. Market Insights (recommendations, insights/analytics widgets)
- **How to explain technically:**
  - Built responsive layouts using React + TypeScript + modern CSS/Tailwind grid & flexbox breakpoints (mobile/tablet/desktop).
  - Kept UI modular with feature-based folder structure, typed API contracts, loading/empty/error states, and reusable layout wrappers.
  - Handled API integration cleanly with centralized HTTP client utilities, consistent error handling, and client/server state separation.

#### Resume Bullet 2 & 3 *(note: Bullet 3 duplicates Bullet 2 on the resume — clean up on next PDF)*:
> *Built reusable React components for dashboard widgets, balance summaries, personalized recommendations, and account workflows, reducing duplicate UI development effort by 25%.*

- **Technical Details & Metric Backing (25% effort reduction):**
  - Instead of re-implementing cards, KPI/balance summary tiles, tables, badges, modals, tabs, and workflow forms per module across 5 areas, extracted composable, prop-driven shared components with strict TypeScript interfaces and variant props.
  - **25% reduction** = reusable primitives meant new screens assembled existing widgets instead of rebuilding markup, validation, and styling from scratch; fewer CSS regressions and faster PR reviews.
  - **Best practice talking points:** Composition over prop explosion (`children`/slots), memoization (`React.memo`, `useMemo`, `useCallback`) only where profiling shows wasted re-renders, consistent accessibility (semantic HTML, keyboard focus).

---

### 2.2 Software Developer — QualityAI Pvt Ltd (July 2024 – Feb 2025, Bangalore)

#### Resume Bullet 1:
> *Developed enterprise applications using Java, Spring Boot Microservices, React, TypeScript, and Node.js, following layered architecture and RESTful API principles.*

- **Layered Architecture Pattern:** `Controller` (request validation, HTTP status mapping) → `Service` (business logic, transactions) → `Repository` (JPA/Hibernate data access) → `DTOs` (decouple API contract from JPA entities) + `@RestControllerAdvice` global exception handler.
- **RESTful Principles:** Proper HTTP verbs (`GET/POST/PUT/PATCH/DELETE`), noun-based versioned URIs, idempotency for safe retries, status codes (`200/201/204/400/401/403/404/409/500`), pagination/filtering, OpenAPI/Swagger documentation.

#### Resume Bullet 2 *(General Motors — first ~8–10 months)*:
> *Migrated ArcGIS authentication from frontend to backend and implemented JWT, OAuth2, and Auth0 SSO across 3 enterprise applications, resolving authentication and login issues.*

- **Why migrate ArcGIS auth from frontend to backend (BFF / Proxy pattern)?**
  - Storing/generating ArcGIS credentials or tokens in the browser exposes secrets (`client_secret`/API keys), causes CORS issues, breaks token refresh consistency across tabs, and risks insecure token storage.
  - Moving auth to the backend keeps credentials strictly server-side, issues/exchanges tokens securely, handles refresh centrally, and returns only short-lived scoped tokens or proxied data to the UI.
- **JWT + OAuth2 + Auth0 SSO across 3 enterprise apps:**
  - **Protocol flow:** OAuth2 Authorization Code Flow (with PKCE for SPAs where applicable) via **Auth0** as Identity Provider (IdP).
  - **SSO:** Shared Auth0 tenant/session lets users sign in once and seamlessly access all 3 enterprise applications without repeated logins.
  - **JWT structure:** Header (alg/typ) + Payload (claims like `sub`, `email`, `roles`, `iss`, `aud`, `iat`, `exp`) + Signature (HMAC-SHA256 / RSA-RS256). Backend validates signature, issuer, audience, and expiry on every request via stateless security filter (`OncePerRequestFilter`).
  - **What login bugs this fixed:** Eliminated expired frontend token loops, CORS/redirect-URI mismatches, inconsistent session state between the 3 apps, and exposed credentials.

#### Resume Bullet 3:
> *Engineered a centralized routing solution with Spring Cloud Gateway and Eureka, directly contributing to a 99.9% uptime for critical user-facing application features.*

- **Architecture:** Single entry point (`Spring Cloud Gateway`, reactive WebFlux/Netty) + service registry (`Eureka Discovery Server`).
- **Route resolution:** Routes use `lb://<service-name>` so clients never hardcode host/port; Eureka tracks heartbeats and evicts dead instances automatically so traffic shifts to healthy instances.
- **How it supports 99.9% uptime (~43.8 min/month allowed downtime):**
  - Dynamic service discovery + client-side load balancing removes single-instance coupling.
  - Centralized cross-cutting concerns (JWT validation, CORS normalization, timeouts, graceful shutdown, readiness health probes) prevent misconfigured services from taking down user flows.
  - Health checks + zero-downtime restart strategies isolate faulty pods/instances.

#### Resume Bullet 4:
> *Optimized caching, data structures, and session management to support 10,000+ concurrent users with zero data conflicts and achieve up to 80% faster load times; developed real-time Chart.js dashboards, improving user engagement by up to 90%.*

- **How 10,000+ concurrent users & 80% faster load times work technically:**
  - **Caching:** Cache-aside / Redis for hot read-heavy data with TTL and explicit invalidation on writes → avoids repeated DB hits.
  - **Data structures:** `Map`/hash lookups ($O(1)$) instead of nested list scans ($O(n^2)$), indexed queries, bounded payload windows, DTO projections instead of loading full ORM object graphs.
  - **Stateless session management:** Stateless JWTs mean no sticky server sessions; horizontal scaling works without session loss or cross-node conflicts.
  - **Zero data conflicts:** Atomic DB operations, transactional boundaries, unique constraints, and optimistic/pessimistic locking considerations on concurrent writes.
- **Chart.js real-time dashboards (90% engagement lift):**
  - Live data updates streamed/polled cleanly into Chart.js datasets, updating only changed points instead of destroying/recreating chart instances on every tick.
  - Interactive tooltips, zoom/filter ranges, responsive containers, and crisp KPI visualizations drove higher user interaction time.

---

## 3. Project 1 — Realtime Paper Trading Platform (`Trade-app-api` + `trade-app`)

> **Repo Locations:**
> - Backend: `resources/project-repos/Trade-app-api` (GitHub: `https://github.com/nishu123a`)
> - Frontend: `resources/project-repos/trade-app`
> - Root Maven Group/Artifact: `in.nishusinha.tradeapp:tradeapp:0.0.1-SNAPSHOT`

### 3.1 Exact Tech Stack (Verified from `pom.xml`, `package.json`, `docker-compose-prod.yml`)

| Layer | Exact Version / Technology |
| :--- | :--- |
| **Java** | Java **21** (`maven.compiler.release=21`) — *Note: UST JD asks Java 17; Dockerfile currently builds with `eclipse-temurin-25`!* |
| **Spring Boot** | **4.1.0** *(per root `pom.xml`; README still says "Spring Boot 3" — trust `pom.xml`!)* |
| **Spring Cloud** | **2025.1.2** (Config Server, Eureka Discovery, Gateway, OpenFeign) |
| **Security / JWT** | Spring Security + **jjwt 0.12.6** (HS256) + `BCryptPasswordEncoder(12)` |
| **ORM / Database** | Spring Data JPA / Hibernate Core + **PostgreSQL 16.4-alpine** |
| **Messaging / Streaming** | **Apache Kafka 3.9.1** (KRaft mode — no ZooKeeper!) + **RabbitMQ 4.0.5** (infra provisioned) |
| **Caching** | **Redis 7.4.1-alpine** (`StringRedisTemplate`, AOF enabled) |
| **WebSocket** | Spring WebSocket + **STOMP** simple broker (`/topic`) |
| **API Docs** | **SpringDoc OpenAPI 3.0.3** (aggregated Swagger UI exclusively at API Gateway) |
| **Testing** | JUnit 5 + Mockito (`JwtGatewayFilterTest.java`, Market interval/hourly/live-sync tests) *(note: `testng 7.12.0` is also declared in root `pom.xml`)* |
| **Frontend** | **Next.js 16.3.4** (App Router), **React 19.2.8**, **TypeScript 5**, **Tailwind CSS v4**, **TanStack React Query v5.102.8**, **Zustand v5.0.15**, **Axios 1.20.0**, **@stomp/stompjs 7.3.0**, **lightweight-charts 5.2.1** (TradingView), **lucide-react** |
| **Reverse Proxy & TLS** | **Nginx 1.29-alpine** + **Certbot (Let's Encrypt)** |
| **Containers & CI/CD** | **Docker** (multi-stage build, non-root `spring` user), **Docker Compose** (dev + prod), **GitHub Actions** → **Oracle Cloud Infrastructure (OCI)** VM |

### 3.2 Microservices Architecture (9 Maven Modules)

| Module | Prod Port | Responsibility | Key Files |
| :--- | :--- | :--- | :--- |
| `config-server` | `8888` | Centralized Spring Cloud Config (`native` profile reading `config-repo/*.yml` + `*-prod.yml`) | `ConfigServerApplication.java`, `config-repo/` |
| `discovery-server` | `8761` | Netflix Eureka Service Registry with healthchecks | `DiscoveryServerApplication.java` |
| `common-lib` | Library | Shared `JwtTokenService`, `JwtPrincipal`, `JwtProperties`, `ApiError`, `EmailService`, `Helper` | `JwtTokenService.java`, `EmailService.java` |
| `api-gateway` | `8080` | Reactive gateway, path routing (`lb://` & `lb:ws://`), JWT validation, header propagation, CORS deduplication, Swagger aggregation | `GatewayConfig.java`, `JwtGatewayFilter.java` |
| `auth-service` | `8081` | Signup, login, JWT access+refresh tokens, logout revocation (SHA-256), OTP password recovery via email, profile & Cloudinary avatar upload | `AuthService.java`, `UserService.java`, `SecurityConfig.java`, `CloudinaryService.java` |
| `market-service` | `8082` | Stock master catalog (15 Indian stocks/ETFs), deterministic 10-year OHLCV historical seeder, live candle append, gainers/losers/trending | `SupportedStockCatalog.java`, `HistoricalMarketDataSeeder.java`, `MarketHistoryService.java`, `MarketPriceHistory.java` |
| `portfolio-service` | `8083` | Virtual cash (₹10,00,000 starting), market BUY/SELL orders, weighted-average cost holdings, ledger transactions, unrealized & today's P/L | `PortfolioService.java`, `Holding.java`, `MarketClient.java`, `FeignAuthConfig.java` |
| `price-stream-service` | `8084` | Generates synthetic live ticks every 2s (Ornstein-Uhlenbeck mean reversion), publishes to Kafka, caches in Redis+local map, persists `PriceHistory`, broadcasts via STOMP WebSocket | `PriceGeneratorService.java`, `PriceEventHandler.java`, `PriceCacheService.java`, `WebSocketConfig.java` |
| `notification-service` | `8085` | Consumes Kafka price ticks, evaluates active price alerts, stores user notifications, Redis-cached watchlist, aggregated dashboard API | `PriceAlertConsumer.java`, `AlertService.java`, `WatchlistService.java`, `WatchlistCacheService.java`, `DashboardService.java` |

### 3.3 Exact End-to-End Request & Event Flows

#### A. Authentication & Gateway Security Flow
1. User calls `POST /api/auth/login` (public path in `JwtGatewayFilter`).
2. `AuthService.login()` verifies password against **BCrypt (strength 12)** hash (`BCryptPasswordEncoder(12)`).
3. `JwtTokenService` (in `common-lib`) mints HS256-signed:
   - **Access token** (`typ: "access"`, short TTL in minutes)
   - **Refresh token** (`typ: "refresh"`, TTL in days)
   - Claims: `iss` (required), `sub` (`userId`), `email`, `roles`, `typ`, `iat`, `exp`.
   - Startup validation fails fast if secret < 32 bytes (256 bits) or blank issuer.
4. For protected requests, `JwtGatewayFilter` (order `-100`) checks `Authorization: Bearer <token>`, parses/verifies JWT, and **mutates downstream headers**:
   - `X-User-Id`
   - `X-User-Email`
   - `X-User-Roles`
5. `JwtGatewayFilter` also runs `beforeCommit()` to **deduplicate CORS headers** (`Access-Control-Allow-Origin`, etc.) so browsers never reject duplicate headers emitted by both gateway and upstream services.
6. Public paths explicitly allowed without token: `/api/auth/{signup,login,refresh,logout,password-recovery/*}`, Swagger/OpenAPI docs, `/ws`, and **exact paths only**: `/api/stocks`, `/api/stocks/`, `/api/prices/latest`, `/api/prices/latest/`. (Subpaths like `/api/stocks/search`, `/api/stocks/RELIANCE`, `/api/market/trending`, `/api/prices/history`, `/api/portfolio`, `/api/admin/market/status` are **all JWT-protected** — verified by `JwtGatewayFilterTest.java`!)
7. **Logout & Revocation:** `AuthService.logout()` hashes the refresh token with **SHA-256** and saves it in `RevokedToken` table; `refresh()` and `JwtAuthenticationFilter` check `revokedTokenRepository.existsById(sha256(token))`. *(Bonus nuance: storing hashes instead of raw tokens prevents token leakage if DB is compromised!)*
8. **Password Recovery:** 6-digit OTP stored in `OtpToken` with 10-minute expiry (`LocalDateTime.now().plusMinutes(10)`), sent via `EmailService`, deleted after successful reset.
9. **Frontend Concurrent 401 Refresh Queue (`trade-app/src/services/api-client.ts`):**
   - Axios response interceptor tracks `isRefreshing` boolean and a `failedQueue` array of pending promises.
   - If 5 API calls hit `401` simultaneously, **only 1** `/api/auth/refresh` call fires; the other 4 wait in `failedQueue` and replay transparently with the new Bearer token once refresh succeeds (or all reject & redirect to login on failure).

#### B. Market Data Simulation & Hibernate Batch Optimization
- **15 Supported NSE Stocks/ETFs (`SupportedStockCatalog.java`):** `RELIANCE`, `TCS`, `INFY`, `HDFCBANK`, `ICICIBANK`, `SBIN`, `ITC`, `LT`, `AXISBANK`, `BHARTIARTL`, `MARUTI`, `TITAN`, `ASIANPAINT`, `NIFTYBEES`, `BANKBEES`.
- **Database Entity (`market_price_candles_history`):**
  - Composite **Unique Constraint:** `uk_market_price_candles_hist_sym_int_time` on `(symbol, candle_interval, candle_time)` — prevents duplicate candles under concurrent appends.
  - Composite **Index:** `idx_market_price_candles_hist_sym_int_time` on `(symbol, candle_interval, candle_time)` — turns range queries into fast index range scans.
  - Secondary **Index:** `idx_market_price_candles_hist_time` on `(candle_time)`.
  - Monetary columns use `BigDecimal` (`precision = 18, scale = 4`) — never `double`/`float`!
- **Startup Seeding (`HistoricalMarketDataSeeder.java`):**
  - Implements `SmartInitializingSingleton` and uses `TransactionTemplate` (avoids proxy/self-invocation issues and controls transaction scope explicitly).
  - Uses **deterministic seed** `new Random(stock.symbol().hashCode())` so historical trends are reproducible.
  - Models realistic market events in `crashFactor(date)`: COVID crash (Feb–Mar 2020), COVID recovery (Mar–Aug 2020), 2022 inflation shock (Jan–Jun 2022), 2023–24 recovery.
  - **Hibernate OOM Prevention:** Flushes and clears persistence context every `BATCH_SIZE = 1000` rows (`saveAll(pending)` → `flush()` → `entityManager.clear()`).
  - **Ongoing 1-second candle append (`@Scheduled(fixedDelayString = 1000)`):** Rate-limits max delta per second to **0.25%** of previous close for smooth charts; if live price diverges **> 5%** from latest close, purges and reseeds cleanly.

#### C. Real-Time Price Streaming Pipeline (Kafka → Redis → PostgreSQL → STOMP WebSocket)
1. `PriceGeneratorService` (`@Scheduled(fixedDelayString = 2000)`):
   - Generates ticks for all 15 symbols using **Ornstein-Uhlenbeck mean reversion** (`distanceRatio * 0.4` pull back to base price) + random tick noise (`±0.15%`).
   - Publishes to Kafka topic `tradeapp.market.prices` with **`symbol` as the Kafka message key** → guarantees ordering per symbol inside the same partition.
   - **Graceful Degradation:** If Kafka publish throws or completes exceptionally, falls back directly to `priceEventHandler.handle(tick)`.
2. Two independent Kafka consumer groups subscribe to the same topic (fan-out pub/sub!):
   - `price-stream-service` (`PriceKafkaConsumer` → `PriceEventHandler`):
     1. Writes latest tick to **Redis** (`tradeapp:prices:latest:{symbol}`) AND in-memory `ConcurrentHashMap` fallback (`PriceCacheService`).
     2. Persists `PriceHistory` row in PostgreSQL.
     3. Broadcasts via `SimpMessagingTemplate` to `/topic/market` (global feed) and `/topic/{symbol}` (detail page).
   - `notification-service` (`PriceAlertConsumer`, `groupId = "notification-service"`):
     1. Loads active `PriceAlert` rows for that symbol (`findBySymbolAndStatus`).
     2. Marks triggered alerts and inserts `UserNotification` rows.
3. **Frontend STOMP Singleton (`trade-app/src/services/market-stream.ts`):**
   - Single shared `@stomp/stompjs` WebSocket client (`ws://` or `wss://` `/ws`), `reconnectDelay: 5000 ms`, incoming/outgoing heartbeats `10000 ms`.
   - Reference-counted listener `Map<symbol, Set<PriceListener>>`: subscribes once per symbol even if multiple widgets listen, unsubscribes automatically when last listener unmounts, and disconnects when no listeners remain.
   - Validates incoming JSON frames (`isValidPrice` type guard) before notifying React hooks (`useLivePrice` / `useLivePrices` → Zustand `terminal.store`).

#### D. Trading & Portfolio Service + OpenFeign
- New users lazily get a `PortfolioAccount` with `₹10,00,000.00` starting cash (`getOrCreateAccount`).
- **Precision:** `BigDecimal` with `RoundingMode.HALF_UP` — scale `4` for quantities/prices, scale `2` for money/percentages.
- **Weighted-Average Cost Basis (`Holding.buy()`):**
  $$\text{newAvgPrice} = \frac{(\text{qty} \times \text{avgPrice}) + (\text{buyQty} \times \text{buyPrice})}{\text{qty} + \text{buyQty}}$$
- **Synchronous Inter-Service Communication:** `MarketClient` (`@FeignClient(name = "market-service")`) resolves via Eureka; `FeignAuthConfig` (`RequestInterceptor`) extracts the inbound `Authorization` header from `RequestContextHolder` and propagates it downstream.
- **Double-Entry-Style Records:** Every buy/sell creates both a `TradeOrder` and a `LedgerTransaction` inside `@Transactional`.
- **Caching (`WatchlistCacheService` in `notification-service`):** Classic **Cache-Aside** pattern with Redis key `tradeapp:watchlist:{userId}`, configurable TTL (default `10 min`), and best-effort `evict(userId)` on add/remove.

#### E. Production Best Practices & CI/CD
- `spring.jpa.open-in-view: false` (prevents holding JDBC connections open during JSON serialization / lazy-loading surprises).
- `hibernate.jdbc.time_zone: UTC`.
- `server.shutdown: graceful` with `timeout-per-shutdown-phase: 30s`.
- Actuator readiness/liveness probes enabled (`show-details: never`).
- Multi-stage `Dockerfile` running as non-root `spring` user (`addgroup -S spring && adduser -S spring`).
- Memory-tuned containers in `docker-compose-prod.yml` (`-Xms128m -Xmx384m -XX:+UseSerialGC`, strict `mem_limit` & `cpus` per service) so the full microservices stack fits comfortably on a modest cloud VM.
- **GitHub Actions (`.github/workflows/deploy.yml`):**
  - Triggers on `push` to `main` (ignores `*.md`, `.gitignore`, `INFO.txt`, `TODO.txt`) + manual `workflow_dispatch` supporting single-service rebuild (`service`), `--no-cache`, and `manage_ssl`.
  - Concurrency group `production_deployment` (`cancel-in-progress: false`) prevents overlapping deployments.
  - SSHs into OCI VM, syncs `.env` from GitHub Secrets (`chmod 600`), runs `docker compose -f docker-compose-prod.yml up -d --build --remove-orphans`, automates **Let's Encrypt / Certbot** SSL issuance & renewal, reloads Nginx to HTTPS, and prunes dangling images.

### 3.4 Honest Codebase Audit & Improvement Talking Points (Interview Gold!)
Be ready if an interviewer reviews the repo or asks *"What would you improve in TradeApp?"*:
1. **Concurrency / Locking on Orders:** `PortfolioService.buy()` / `sell()` uses `@Transactional`, NOT yet `@Version` optimistic locking or `SELECT ... FOR UPDATE` pessimistic locking on `PortfolioAccount` / `Holding`. Mention adding optimistic locking (`@Version`) or pessimistic row lock + **idempotency key** on `POST /orders/buy` to prevent double-spends!
2. **Execution Price Consistency:** `buy()`/`sell()` currently execute at `stock.referencePrice()` while `toHoldingResponse()` values `lastPrice` using `candle.close()`. Mention unifying both to read from the latest live price cache (Redis) so P/L and execution price match 100%.
3. **Outbox Pattern / Saga:** Currently Kafka fallback calls `priceEventHandler.handle(tick)` directly; for real money trading, mention **Transactional Outbox** pattern, dead-letter topics (DLQ), retry/backoff, and Resilience4j circuit breakers on `OpenFeign`.
4. **Docs vs Code Drift (minor):** `API_LIMITATIONS.md` states orders/transactions have no pagination, no `todayPnl`, and no profile avatar — whereas the actual source code **does** have `Pageable` on orders/transactions, **does** compute `todayPnl`/`todayPnlPercent`, and **does** include `CloudinaryService` avatar upload. Also `README.md` says "Spring Boot 3" while `pom.xml` uses `4.1.0`; `api-gateway.yml` (dev & prod default) still has `10s` response timeout while `API_LIMITATIONS.md` recommends `60s`.
5. **Minor Build/Config Hygiene:** Root `pom.xml` has `jackson-databind` listed twice and `testng` with `compile` scope; `Dockerfile` uses `eclipse-temurin-25` while `pom.xml` targets Java `21`; `deploy.yml` default `SSL_EMAIL` has a typo (`@gmail.com@gmail.com`); `AuthService.generateOtp()` uses `java.util.Random` instead of `SecureRandom` (great security catch to mention!).
6. **Scaling WebSockets:** Spring's `enableSimpleBroker("/topic")` is single-node in-memory; to scale `price-stream-service` horizontally across multiple pods, swap to **STOMP broker relay** (RabbitMQ / Redis Pub/Sub) + sticky/ALB WebSocket routing.

---

## 4. Project 2 — eShop (`Mern_eShop-main`)

> **Repo Location:** `resources/project-repos/Mern_eShop-main` (GitHub: `https://github.com/nishu123a`)

### 4.1 Verified Implementation Details
- **Frontend:** React **18.2.0**, `react-router-dom` **v5.1.2**, `axios` **1.6.0**, `moment`, `query-string`, `react-stripe-checkout` **2.6.3**, Create React App (`react-scripts 5.0.1`).
  - Route guards: `PrivateRoute` (user dashboard) and `AdminRoute` (category/product/order CRUD management).
  - Pages: `Home`, `Cart`, `OrderForm`, `Signup`, `Signin`, `UpdatePassword`, `UserDashBoard`, `AdminDashBoard`, `AddCategory`, `ManageCategories`, `AddProduct`, `ManageProducts`, `UpdateProduct`, `ManageOrders`.
  - Helpers: `cartHelper.js`, `coreapicalls.js`, `ImageHelper.js`, `adminapicall.js`, `userapicalls.js`.
- **Backend Models (Mongoose / MongoDB):**
  - `User` (`models/user.js`): Virtual `password` setter generates per-user `salt` via `uuid/v1` and stores **HMAC-SHA256** hash in `encry_password`; `role` (`0` = customer, non-zero = admin); `purchases` array.
  - `Product` (`models/product.js`): `name`, `description`, `price`, `category` (`ObjectId` ref `Category`), `stock` (custom non-negative validator), `sold` counter, `photo` stored as binary `Buffer` + `contentType`.
  - `Order` (`models/order.js`): Embedded `ProductCart` subdocuments, `transaction_id`, `amount`, `address`, `status` enum (`cancelled`, `Delivered`, `Shipped`, `Processing`, `Received`), `user` ref.
- **Backend Controllers & Key Patterns:**
  - `controllers/auth.js`: `express-validator` input validation, `jsonwebtoken` signing (`{ _id: user._id }`), token stored in cookie + JSON response, middleware chain: `isSignedIn` (`express-jwt`), `isAuthenticated` (`profile._id == auth._id`), `isAdmin` (`role !== 0`).
  - `controllers/product.js`: `formidable` multipart form parsing with **3 MB image size limit**; `.select("-photo")` projection on list endpoints to keep responses fast (images served lazily via separate `/photo` middleware!); **`Product.bulkWrite()`** atomic stock decrement (`$inc: { stock: -count, sold: +count }`) during order placement!
  - `controllers/order.js`: Populates user/product refs, updates order status enums.
  - `routes/payment.js`: Stripe `paymentIntents.create({ amount, currency })` returning `clientSecret`.

### 4.2 Honest Audit & Improvement Notes (Critical!)
1. **Security Issue — Rotate/Remove Hardcoded Key:** `routes/payment.js` contains a hardcoded Stripe test secret key (DO NOT quote it anywhere). Move to `process.env.STRIPE_SECRET_KEY` and rotate the key in Stripe Dashboard.
2. **Repo Snapshot Notes:**
   - The repo snapshot does **not** include the root Express entry point (`app.js`/`server.js`) or `backend/package.json`.
   - Frontend folders (`admin/`, `auth/`, `core/`, `user/`) are duplicated at both root and `src/` — mention standardizing to a single `src/` tree.
   - `routes/payment.js` is not fully wired as an Express router (`app.post(...)` without `router`).
   - `models/order.js` has a small schema nesting bug (`count`/`price` inside `name` object).
   - **Resume Claim — "Personalized product recommendations" & "45% online sales boost":** There is **no recommendation engine code** present in this local snapshot. Be ready to explain how you approached recommendations conceptually (e.g., category/purchase-history-based filtering, trending/best-seller `sold`-count sorting, collaborative filtering or GenAI embeddings if extending it) and be honest about whether that logic lived in another branch/service or prototype.
3. **Production Upgrade Talking Points (if asked how to modernize eShop):**
   - Replace HMAC-SHA256 + `uuid/v1` with **bcrypt / Argon2**.
   - Move product photos from MongoDB `Buffer` (16 MB BSON limit, hurts query perf) to **AWS S3 + CloudFront CDN** (pre-signed URLs).
   - Migrate `react-scripts` (CRA) → **Vite / Next.js**, `react-router-dom` v5 → v6/v7, add TypeScript & Stripe Webhooks for idempotent order confirmation.

---

## 5. UST Global JD (`resources/JD.pdf`) — Alignment & Gap-Bridge Matrix

> Role: **Java Full Stack Developer - II** (Job ID `70191`)

| JD Requirement | Nishu's Status | Verified Evidence / Quick Bridge Talking Point |
| :--- | :--- | :--- |
| **Strong Java 17** | **Strong** | Builds with Java 21 in `Trade-app-api` — knows all Java 17 LTS features (records, sealed classes, pattern matching for `instanceof`, switch expressions, text blocks) + Java 21 virtual threads & sequenced collections. |
| **Core Spring, DI, Config** | **Strong** | Constructor injection (`@RequiredArgsConstructor`), `@Configuration`/`@Bean`, `@Value`, `@ConfigurationProperties`, profiles (`prod`/`native`), Spring Cloud Config Server. |
| **Microservices & REST APIs** | **Strong** | **TradeApp:** 5 business microservices + Gateway + Eureka + Config Server + `common-lib` + OpenFeign + Kafka. **Boeing OSS:** Multi-app B2B platform (React + Spring Boot / React + .NET) under a React + Spring Boot shell with sync & async inter-app communication. |
| **Hibernate, JPA, JDBC, Maven** | **Strong** | **FPQ (Boeing):** Composite primary keys (`@EmbeddedId`/`@IdClass`) for Checklist & Template versioning, hierarchical entities (`Checklist → Section → Topic → Question`), transactional deep cloning. **TradeApp:** Unique/composite indexes, `open-in-view: false`, batch flush/clear (`BATCH_SIZE = 1000`), multi-module Maven. Be sharp on N+1, LAZY/EAGER, 1st/2nd-level cache, and raw JDBC (`PreparedStatement`, HikariCP). |
| **SOAP & Apache CXF** | **Prep Gap — Refresh!** | Not in current repos. Ready crisp comparison: REST (JSON, HTTP verbs, stateless, lightweight, OpenAPI) vs SOAP (XML, strict WSDL contract, WS-Security/WS-AtomicTransaction, enterprise banking/legacy integration). Apache CXF implements JAX-WS (SOAP) and JAX-RS (REST) in Spring Boot (`cxf-spring-boot-starter-jaxws`, `@WebService`, `EndpointImpl`). |
| **OOP, SOLID, Design Patterns** | **Strong** | Seen directly in repos: Strategy/Factory/Builder (Lombok `@Builder`), Singleton (`MarketStream`), Proxy/Decorator (`JwtGatewayFilter`, `FeignAuthConfig`), Cache-Aside (`WatchlistCacheService`), Observer/Pub-Sub (Kafka + STOMP). |
| **React or Angular + TypeScript** | **Strong (React/TS); Prep (Angular/RxJS)** | Deep React 18/19 + Next.js 16 + TypeScript + Zustand + TanStack Query. For Angular/RxJS questions: map React concepts cleanly (`useEffect`+fetch/Stream → `Observable`/`switchMap`/`debounceTime`, Zustand/Context → Injectable Service + `BehaviorSubject`/Signals, props/emitters → `@Input`/`@Output`, Route Guards → `CanActivate`). |
| **HTML5, CSS3, Responsive UI, UI Libs** | **Strong** | Tailwind CSS v4, custom design tokens, responsive Constellation dashboard across 5 areas, Chart.js, TradingView Lightweight Charts. |
| **Oracle SQL & Query Optimization** | **Strong SQL (PostgreSQL); Prep Oracle specifics** | Knows relational modeling, composite indexes, unique constraints, transactions, pagination. Refresh Oracle-specific terms: `ROWNUM` / `FETCH FIRST n ROWS ONLY`, sequences & `IDENTITY`, `NVL`/`COALESCE`, `EXPLAIN PLAN`, B-tree vs Bitmap indexes, `MERGE INTO`, PL/SQL cursors/procedures/triggers, partitioning, `VARCHAR2`/`NUMBER`. |
| **AWS & Docker Fundamentals** | **Strong Docker/OCI; Prep AWS service mapping** | Multi-stage Dockerfiles, Compose, Nginx, Let's Encrypt, OCI VM CI/CD. Map 1:1 to AWS: OCI VM → **EC2** / **ECS Fargate** / **EKS**, PostgreSQL → **RDS / Aurora**, Redis → **ElastiCache**, Kafka → **MSK** (or SQS/SNS), Cloudinary/uploads → **S3 + CloudFront**, `.env` secrets → **Secrets Manager / Parameter Store**, Nginx/Gateway → **ALB + API Gateway**, Certbot → **ACM**. |
| **Git & CI/CD Pipelines** | **Strong** | GitHub Actions `deploy.yml` with SSH, concurrency locks, env sync, selective service rebuild, SSL renewal, image pruning. |
| **JUnit, Mockito & Frontend Testing** | **Strong** | `JwtGatewayFilterTest.java` (JUnit 5 + `@ExtendWith(MockitoExtension.class)`, `@Mock`, `verify`/`never`), market interval tests, Playwright on resume, `@testing-library/react` in `Mern_eShop`. |
| **JWT & Application Security** | **Very Strong** | `common-lib` `JwtTokenService` (HS256, issuer/typ validation), `JwtGatewayFilter`, `BCryptPasswordEncoder(12)`, SHA-256 refresh token revocation, OAuth2/Auth0 SSO & ArcGIS BFF migration at QualityAI. Also mention CORS, CSRF, SQLi prevention, rate limiting, OWASP Top 10. |
| **GitHub Copilot / Kiro / GenAI** | **Strong** | Resume lists AI-Based Solutions + building this custom Copilot Agent (`.agent.md` + RAG/grounding via fact sheet + codebase). Know RAG, embeddings, chunking, hallucination mitigation, prompt engineering, tool calling, MCP, agentic workflows, Spring AI, LangChain4j, responsible AI/code review. |

---

## 6. Quick Resume Polish Reminders (Optional, Not Blocking)
1. Fix typo: `"Kubernates"` → `"Kubernetes"`, `"Rest APIS"` → `"REST APIs"`.
2. Remove duplicated bullet #3 under *Software Development Engineer (Mar 2025 – Present)* — replace with a distinct impact bullet (e.g., testing/Playwright, performance, or cross-team API integration).
3. Update `Trade-app-api/README.md` Spring Boot version (`4.1.0` vs `3`) and `pom.xml` duplicate `jackson-databind` if sharing repo link during interviews.
4. Rotate & move the hardcoded Stripe test key in `Mern_eShop-main/routes/payment.js` into `.env`.
