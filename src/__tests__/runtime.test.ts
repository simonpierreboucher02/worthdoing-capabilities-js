import { describe, it, expect } from "vitest";
import { CapabilityRuntime } from "../runtime";

describe("CapabilityRuntime", () => {
  it("should initialize with default config", () => {
    const runtime = new CapabilityRuntime();
    expect(runtime).toBeDefined();
    expect(runtime.exa).toBeDefined();
    expect(runtime.tavily).toBeDefined();
    expect(runtime.firecrawl).toBeDefined();
    expect(runtime.openrouter).toBeDefined();
    expect(runtime.openalex).toBeDefined();
    expect(runtime.fmp).toBeDefined();
    expect(runtime.eodhd).toBeDefined();
  });

  it("should list all capabilities", () => {
    const runtime = new CapabilityRuntime();
    const caps = runtime.listCapabilities();
    expect(caps.length).toBeGreaterThanOrEqual(20);
    expect(caps).toContain("exa.search");
    expect(caps).toContain("openrouter.chat");
    expect(caps).toContain("openalex.works");
  });

  it("should accept custom API keys", () => {
    const runtime = new CapabilityRuntime({
      apiKeys: { exa: "test-key" },
    });
    expect(runtime.exa).toBeDefined();
  });

  it("should track and clear history", () => {
    const runtime = new CapabilityRuntime();
    expect(runtime.history).toEqual([]);
    runtime.clearHistory();
    expect(runtime.history).toEqual([]);
  });
});
