import { request } from "../http";
import type { StockQuote } from "../types";

const BASE_URL = "https://financialmodelingprep.com/api/v3";

export class FMPClient {
  constructor(private readonly apiKey: string) {}

  async quote(symbol: string): Promise<StockQuote[]> {
    return request<StockQuote[]>(`${BASE_URL}/quote/${encodeURIComponent(symbol)}`, {
      params: { apikey: this.apiKey },
    });
  }

  async profile(symbol: string): Promise<Record<string, unknown>[]> {
    return request<Record<string, unknown>[]>(`${BASE_URL}/profile/${encodeURIComponent(symbol)}`, {
      params: { apikey: this.apiKey },
    });
  }

  async financialStatements(symbol: string, options: { type?: "income-statement" | "balance-sheet-statement" | "cash-flow-statement"; period?: "annual" | "quarter"; limit?: number } = {}): Promise<Record<string, unknown>[]> {
    const type = options.type ?? "income-statement";
    return request<Record<string, unknown>[]>(`${BASE_URL}/${type}/${encodeURIComponent(symbol)}`, {
      params: { apikey: this.apiKey, period: options.period ?? "annual", limit: options.limit ?? 5 },
    });
  }

  async historicalPrices(symbol: string, options: { from?: string; to?: string } = {}): Promise<{ historical: Record<string, unknown>[] }> {
    return request<{ historical: Record<string, unknown>[] }>(`${BASE_URL}/historical-price-full/${encodeURIComponent(symbol)}`, {
      params: { apikey: this.apiKey, from: options.from, to: options.to },
    });
  }
}
