export interface CapabilityConfig {
  apiKeys?: {
    exa?: string;
    tavily?: string;
    firecrawl?: string;
    openrouter?: string;
    openalex?: string;
    fmp?: string;
    eodhd?: string;
  };
  timeout?: number;
  retries?: number;
}

export interface ExecutionResult<T = Record<string, unknown>> {
  success: boolean;
  data: T;
  duration_ms: number;
  cached: boolean;
  error?: string;
}

export interface CapabilityRecord {
  capability: string;
  timestamp: Date;
  input: Record<string, unknown>;
  output: Record<string, unknown> | null;
  status: "success" | "error" | "timeout";
  duration_ms: number;
}

// Common response types
export interface SearchResult {
  title: string;
  url: string;
  content?: string;
  score?: number;
}

export interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  change_percent: number;
  volume: number;
  market_cap?: number;
}

export interface ScholarlyWork {
  id: string;
  doi?: string;
  title: string;
  publication_year?: number;
  authors: { name: string; orcid?: string; institution?: string }[];
  abstract?: string;
  cited_by_count: number;
  is_oa: boolean;
  source_name?: string;
  url?: string;
}
