/**
 * WorthDoing Capabilities — Official TypeScript SDK
 *
 * Portable, composable, production-grade agent actions.
 * Built by WorthDoing AI.
 */

export { CapabilityRuntime } from "./runtime";
export type { CapabilityConfig, ExecutionResult, CapabilityRecord } from "./types";

// Capability clients
export { ExaClient } from "./capabilities/exa";
export { TavilyClient } from "./capabilities/tavily";
export { FirecrawlClient } from "./capabilities/firecrawl";
export { OpenRouterClient } from "./capabilities/openrouter";
export { OpenAlexClient } from "./capabilities/openalex";
export { FMPClient } from "./capabilities/fmp";
export { EODHDClient } from "./capabilities/eodhd";
export { DocumentClient } from "./capabilities/documents";

export const VERSION = "0.1.0";
