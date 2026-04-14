import { describe, it, expect } from "vitest";

describe("HTTP module", () => {
  it("should export request function", async () => {
    const { request } = await import("../http");
    expect(typeof request).toBe("function");
  });
});
