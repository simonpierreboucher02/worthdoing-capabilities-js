import { request } from "../http";

const BASE_URL = "https://api.firecrawl.dev/v1";

export class FirecrawlClient {
  constructor(private readonly apiKey: string) {}

  private headers(): Record<string, string> {
    return { Authorization: `Bearer ${this.apiKey}` };
  }

  async scrape(url: string, options: { formats?: string[] } = {}): Promise<Record<string, unknown>> {
    return request<Record<string, unknown>>(`${BASE_URL}/scrape`, {
      method: "POST",
      headers: this.headers(),
      body: { url, formats: options.formats ?? ["markdown"] },
    });
  }

  async search(query: string, options: { limit?: number } = {}): Promise<Record<string, unknown>> {
    return request<Record<string, unknown>>(`${BASE_URL}/search`, {
      method: "POST",
      headers: this.headers(),
      body: { query, limit: options.limit ?? 5 },
    });
  }

  async map(url: string): Promise<{ links: string[] }> {
    return request<{ links: string[] }>(`${BASE_URL}/map`, {
      method: "POST",
      headers: this.headers(),
      body: { url },
    });
  }
}
