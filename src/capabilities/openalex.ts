import { request } from "../http";
import type { ScholarlyWork } from "../types";

const BASE_URL = "https://api.openalex.org";

export class OpenAlexClient {
  constructor(private readonly apiKey: string) {}

  private params(extra: Record<string, string | number | boolean | undefined> = {}): Record<string, string | number | boolean | undefined> {
    return { mailto: this.apiKey || undefined, ...extra };
  }

  async works(filter?: string, options: { perPage?: number; page?: number; search?: string } = {}): Promise<{ results: ScholarlyWork[]; meta: Record<string, unknown> }> {
    return request<{ results: ScholarlyWork[]; meta: Record<string, unknown> }>(`${BASE_URL}/works`, {
      params: this.params({
        filter,
        per_page: options.perPage ?? 25,
        page: options.page ?? 1,
        search: options.search,
      }),
    });
  }

  async authors(filter?: string, options: { perPage?: number; page?: number; search?: string } = {}): Promise<{ results: Record<string, unknown>[]; meta: Record<string, unknown> }> {
    return request<{ results: Record<string, unknown>[]; meta: Record<string, unknown> }>(`${BASE_URL}/authors`, {
      params: this.params({
        filter,
        per_page: options.perPage ?? 25,
        page: options.page ?? 1,
        search: options.search,
      }),
    });
  }

  async institutions(filter?: string, options: { perPage?: number; page?: number; search?: string } = {}): Promise<{ results: Record<string, unknown>[]; meta: Record<string, unknown> }> {
    return request<{ results: Record<string, unknown>[]; meta: Record<string, unknown> }>(`${BASE_URL}/institutions`, {
      params: this.params({
        filter,
        per_page: options.perPage ?? 25,
        page: options.page ?? 1,
        search: options.search,
      }),
    });
  }
}
