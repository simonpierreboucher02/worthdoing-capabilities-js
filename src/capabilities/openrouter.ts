import { request } from "../http";

const BASE_URL = "https://openrouter.ai/api/v1";

export class OpenRouterClient {
  constructor(private readonly apiKey: string) {}

  private headers(): Record<string, string> {
    return { Authorization: `Bearer ${this.apiKey}` };
  }

  async chat(messages: { role: string; content: string }[], options: { model?: string; temperature?: number; maxTokens?: number } = {}): Promise<Record<string, unknown>> {
    return request<Record<string, unknown>>(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: this.headers(),
      body: {
        model: options.model ?? "openai/gpt-4o-mini",
        messages,
        temperature: options.temperature,
        max_tokens: options.maxTokens,
      },
    });
  }

  async models(): Promise<{ data: { id: string; name: string; pricing: Record<string, unknown> }[] }> {
    return request<{ data: { id: string; name: string; pricing: Record<string, unknown> }[] }>(`${BASE_URL}/models`, {
      headers: this.headers(),
    });
  }
}
