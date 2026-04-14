import type { CapabilityConfig, CapabilityRecord } from "./types";
import { ExaClient } from "./capabilities/exa";
import { TavilyClient } from "./capabilities/tavily";
import { FirecrawlClient } from "./capabilities/firecrawl";
import { OpenRouterClient } from "./capabilities/openrouter";
import { OpenAlexClient } from "./capabilities/openalex";
import { FMPClient } from "./capabilities/fmp";
import { EODHDClient } from "./capabilities/eodhd";

export class CapabilityRuntime {
  readonly exa: ExaClient;
  readonly tavily: TavilyClient;
  readonly firecrawl: FirecrawlClient;
  readonly openrouter: OpenRouterClient;
  readonly openalex: OpenAlexClient;
  readonly fmp: FMPClient;
  readonly eodhd: EODHDClient;

  private _history: CapabilityRecord[] = [];

  constructor(config: CapabilityConfig = {}) {
    const keys = config.apiKeys ?? {};
    this.exa = new ExaClient(keys.exa ?? process.env.EXA_API_KEY ?? "");
    this.tavily = new TavilyClient(keys.tavily ?? process.env.TAVILY_API_KEY ?? "");
    this.firecrawl = new FirecrawlClient(keys.firecrawl ?? process.env.FIRECRAWL_API_KEY ?? "");
    this.openrouter = new OpenRouterClient(keys.openrouter ?? process.env.OPENROUTER_API_KEY ?? "");
    this.openalex = new OpenAlexClient(keys.openalex ?? process.env.OPENALEX_API_KEY ?? "");
    this.fmp = new FMPClient(keys.fmp ?? process.env.FMP_API_KEY ?? "");
    this.eodhd = new EODHDClient(keys.eodhd ?? process.env.EODHD_API_KEY ?? "");
  }

  get history(): CapabilityRecord[] {
    return [...this._history];
  }

  /** @internal */
  _record(record: CapabilityRecord): void {
    this._history.push(record);
  }

  clearHistory(): void {
    this._history = [];
  }

  listCapabilities(): string[] {
    return [
      "exa.search", "exa.findSimilar", "exa.contents", "exa.answer",
      "tavily.search", "tavily.extract",
      "firecrawl.scrape", "firecrawl.search", "firecrawl.map",
      "openrouter.chat", "openrouter.models",
      "openalex.works", "openalex.authors", "openalex.institutions",
      "fmp.quote", "fmp.profile", "fmp.financialStatements", "fmp.historicalPrices",
      "eodhd.eod", "eodhd.fundamentals", "eodhd.search",
    ];
  }
}
