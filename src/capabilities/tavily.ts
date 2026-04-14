import { request } from "../http";
import type { SearchResult } from "../types";

const BASE_URL = "https://api.tavily.com";

export class TavilyClient {
  constructor(private readonly apiKey: string) {}

  async search(query: string, options: { maxResults?: number; searchDepth?: "basic" | "advanced"; includeAnswer?: boolean } = {}): Promise<{ results: SearchResult[]; answer?: string }> {
    return request<{ results: SearchResult[]; answer?: string }>(`${BASE_URL}/search`, {
      method: "POST",
      body: {
        api_key: this.apiKey,
        query,
        max_results: options.maxResults ?? 10,
        search_depth: options.searchDepth ?? "basic",
        include_answer: options.includeAnswer ?? false,
      },
    });
  }

  async extract(urls: string[]): Promise<{ results: { url: string; raw_content: string }[] }> {
    return request<{ results: { url: string; raw_content: string }[] }>(`${BASE_URL}/extract`, {
      method: "POST",
      body: { api_key: this.apiKey, urls },
    });
  }
}
