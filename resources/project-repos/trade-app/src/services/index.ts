import apiClient from "./api-client";
import type {
  AuthResponse,
  LoginRequest,
  SignupRequest,
  UpdateProfileRequest,
  ChangePasswordRequest,
  PasswordRecoveryRequest,
  PasswordResetRequest,
  UserResponse,
  StockResponse,
  CandleResponse,
  MarketMoverResponse,
  MarketTrendResponse,
  PriceResponse,
  OrderRequest,
  OrderResponse,
  PortfolioResponse,
  PortfolioSummaryResponse,
  HoldingResponse,
  TransactionResponse,
  WatchlistResponse,
  AlertRequest,
  AlertResponse,
  NotificationResponse,
  UnreadCountResponse,
  DashboardResponse,
  PageResponse,
} from "@/types/api.types";

// ─── Auth API ─────────────────────────────────────────────────────────────────

export const authApi = {
  signup: (data: SignupRequest) =>
    apiClient.post<AuthResponse>("/api/auth/signup", data).then((r) => r.data),

  login: (data: LoginRequest) =>
    apiClient.post<AuthResponse>("/api/auth/login", data).then((r) => r.data),

  refresh: (refreshToken: string) =>
    apiClient
      .post<AuthResponse>("/api/auth/refresh", { refreshToken })
      .then((r) => r.data),

  logout: (refreshToken: string) =>
    apiClient
      .post<void>("/api/auth/logout", { refreshToken })
      .then((r) => r.data),

  getMe: () =>
    apiClient.get<UserResponse>("/api/users/me").then((r) => r.data),

  updateProfile: (data: UpdateProfileRequest) =>
    apiClient.put<UserResponse>("/api/users/me", data).then((r) => r.data),

  uploadAvatar: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return apiClient
      .post<UserResponse>("/api/users/me/avatar", formData)
      .then((r) => r.data);
  },

  deleteAvatar: () =>
    apiClient.delete<UserResponse>("/api/users/me/avatar").then((r) => r.data),

  changePassword: (data: ChangePasswordRequest) =>
    apiClient.put<void>("/api/users/password", data).then((r) => r.data),

  requestPasswordRecovery: (data: PasswordRecoveryRequest) =>
    apiClient
      .post<void>("/api/auth/password-recovery/request", data)
      .then((r) => r.data),

  resetPassword: (data: PasswordResetRequest) =>
    apiClient
      .post<void>("/api/auth/password-recovery/reset", data)
      .then((r) => r.data),
};

// ─── Stocks & Market API ──────────────────────────────────────────────────────

export interface MarketHistoryParams {
  interval?: string;
  range?: string;
  from?: string;
  to?: string;
}

export const marketApi = {
  getStocks: (page = 0, size = 20, q?: string) =>
    apiClient
      .get<PageResponse<StockResponse>>("/api/stocks", {
        params: { page, size, q: q || undefined },
      })
      .then((r) => r.data),

  searchStocks: (q: string) =>
    apiClient
      .get<StockResponse[]>("/api/stocks/search", { params: { q } })
      .then((r) => r.data),

  getStock: (symbol: string) =>
    apiClient.get<StockResponse>(`/api/stocks/${symbol}`).then((r) => r.data),

  getHistory: (symbol: string, params?: MarketHistoryParams) =>
    apiClient
      .get<CandleResponse[]>(`/api/market/history/${symbol}`, {
        params,
        timeout: 60_000,
      })
      .then((r) => r.data),

  getLatestCandle: (symbol: string) =>
    apiClient
      .get<CandleResponse>(`/api/market/candle/${symbol}`)
      .then((r) => r.data),

  getGainers: () =>
    apiClient
      .get<MarketMoverResponse[]>("/api/market/gainers")
      .then((r) => r.data),

  getLosers: () =>
    apiClient
      .get<MarketMoverResponse[]>("/api/market/losers")
      .then((r) => r.data),

  getTrending: () =>
    apiClient
      .get<MarketTrendResponse[]>("/api/market/trending")
      .then((r) => r.data),
};

// ─── Prices API ───────────────────────────────────────────────────────────────

export const pricesApi = {
  getLatestPrices: () =>
    apiClient.get<PriceResponse[]>("/api/prices/latest").then((r) => r.data),

  getPrice: (symbol: string) =>
    apiClient.get<PriceResponse>(`/api/prices/${symbol}`).then((r) => r.data),

  getPriceHistory: (symbol?: string, limit = 100) =>
    apiClient
      .get<PriceResponse[]>("/api/prices/history", {
        params: { symbol, limit },
      })
      .then((r) => r.data),
};

// ─── Orders API ───────────────────────────────────────────────────────────────

export const ordersApi = {
  buy: (data: OrderRequest) =>
    apiClient.post<OrderResponse>("/api/orders/buy", data).then((r) => r.data),

  sell: (data: OrderRequest) =>
    apiClient.post<OrderResponse>("/api/orders/sell", data).then((r) => r.data),

  getHistory: (page = 0, size = 20) =>
    apiClient
      .get<PageResponse<OrderResponse>>("/api/orders/history", {
        params: { page, size },
      })
      .then((r) => r.data),
};

// ─── Portfolio & Transactions API ─────────────────────────────────────────────

export const portfolioApi = {
  getPortfolio: () =>
    apiClient.get<PortfolioResponse>("/api/portfolio").then((r) => r.data),

  getSummary: () =>
    apiClient
      .get<PortfolioSummaryResponse>("/api/portfolio/summary")
      .then((r) => r.data),

  getHoldings: () =>
    apiClient
      .get<HoldingResponse[]>("/api/portfolio/holdings")
      .then((r) => r.data),
};

export const transactionsApi = {
  getTransactions: (page = 0, size = 20) =>
    apiClient
      .get<PageResponse<TransactionResponse>>("/api/transactions", {
        params: { page, size },
      })
      .then((r) => r.data),
};

// ─── Watchlist, Alerts, Notifications & Dashboard API ─────────────────────────

export const notificationsApi = {
  getWatchlist: () =>
    apiClient.get<WatchlistResponse[]>("/api/watchlist").then((r) => r.data),

  addToWatchlist: (symbol: string) =>
    apiClient
      .post<WatchlistResponse>("/api/watchlist", { symbol })
      .then((r) => r.data),

  removeFromWatchlist: (symbol: string) =>
    apiClient.delete<void>(`/api/watchlist/${symbol}`).then((r) => r.data),

  getAlerts: () =>
    apiClient.get<AlertResponse[]>("/api/alerts").then((r) => r.data),

  createAlert: (data: AlertRequest) =>
    apiClient.post<AlertResponse>("/api/alerts", data).then((r) => r.data),

  deleteAlert: (id: number) =>
    apiClient.delete<void>(`/api/alerts/${id}`).then((r) => r.data),

  getNotifications: (limit = 100) =>
    apiClient
      .get<NotificationResponse[]>("/api/notifications", {
        params: { limit },
      })
      .then((r) => r.data),

  getUnreadCount: () =>
    apiClient
      .get<UnreadCountResponse>("/api/notifications/unread-count")
      .then((r) => r.data),

  markAsRead: (id: number) =>
    apiClient
      .patch<NotificationResponse>(`/api/notifications/${id}/read`)
      .then((r) => r.data),

  markAllAsRead: () =>
    apiClient.post<void>("/api/notifications/read-all").then((r) => r.data),

  getDashboard: () =>
    apiClient.get<DashboardResponse>("/api/dashboard").then((r) => r.data),
};

