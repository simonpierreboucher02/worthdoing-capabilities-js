import { request } from "../http";

const BASE_URL = "https://eodhd.com/api";

export class EODHDClient {
  constructor(private readonly apiKey: string) {}

  async eod(symbol: string, options: { from?: string; to?: string; period?: "d" | "w" | "m" } = {}): Promise<Record<string, unknown>[]> {
    return request<Record<string, unknown>[]>(`${BASE_URL}/eod/${encodeURIComponent(symbol)}`, {
      params: { api_token: this.apiKey, fmt: "json", from: options.from, to: options.to, period: options.period ?? "d" },
    });
  }

  async fundamentals(symbol: string): Promise<Record<string, unknown>> {
    return request<Record<string, unknown>>(`${BASE_URL}/fundamentals/${encodeURIComponent(symbol)}`, {
      params: { api_token: this.apiKey, fmt: "json" },
    });
  }

  async search(query: string, options: { limit?: number } = {}): Promise<Record<string, unknown>[]> {
    return request<Record<string, unknown>[]>(`${BASE_URL}/search/${encodeURIComponent(query)}`, {
      params: { api_token: this.apiKey, fmt: "json", limit: options.limit ?? 10 },
    });
  }
}
