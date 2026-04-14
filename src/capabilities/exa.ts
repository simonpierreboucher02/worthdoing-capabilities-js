import { request } from "../http";
import type { SearchResult } from "../types";

const BASE_URL = "https://api.exa.ai";

export class ExaClient {
  constructor(private readonly apiKey: string) {}

  private headers(): Record<string, string> {
    return { "x-api-key": this.apiKey };
  }

  async search(query: string, options: { numResults?: number; type?: string; useAutoprompt?: boolean } = {}): Promise<SearchResult[]> {
    const data = await request<{ results: SearchResult[] }>(`${BASE_URL}/search`, {
      method: "POST",
      headers: this.headers(),
      body: { query, num_results: options.numResults ?? 10, type: options.type, use_autoprompt: options.useAutoprompt },
    });
    return data.results;
  }

  async findSimilar(url: string, options: { numResults?: number } = {}): Promise<SearchResult[]> {
    const data = await request<{ results: SearchResult[] }>(`${BASE_URL}/findSimilar`, {
      method: "POST",
      headers: this.headers(),
      body: { url, num_results: options.numResults ?? 10 },
    });
    return data.results;
  }

  async contents(ids: string[], options: { text?: boolean; highlights?: boolean } = {}): Promise<Record<string, unknown>[]> {
    const data = await request<{ results: Record<string, unknown>[] }>(`${BASE_URL}/contents`, {
      method: "POST",
      headers: this.headers(),
      body: { ids, text: options.text ?? true, highlights: options.highlights ?? false },
    });
    return data.results;
  }

  async answer(query: string): Promise<{ answer: string; sources: SearchResult[] }> {
    return request<{ answer: string; sources: SearchResult[] }>(`${BASE_URL}/answer`, {
      method: "POST",
      headers: this.headers(),
      body: { query },
    });
  }
}
