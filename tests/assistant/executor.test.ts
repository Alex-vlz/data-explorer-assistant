import { describe, expect, it, vi } from "vitest"

vi.mock("#imports", () => ({
  useRuntimeConfig: () => ({
    assistant: {
      dataClient: "mock",
    },
  }),
}))

describe("assistant executor", () => {
  it("executes actions with the mock data client", async () => {
    const { executeAssistantPlan } = await import("~/server/assistant/executor")
    const { getUserContext } = await import("~/server/assistant/context")

    const result = await executeAssistantPlan(
      {
        intent: "Main KPIs",
        applied_filters: {
          retailer: "north-mart",
          analysisStartDate: "2025-01-01",
          analysisEndDate: "2025-01-31",
        },
        plan: [{ action: "global.kpis_main" }],
        response_style: "concise",
      },
      getUserContext(),
      "trace-test",
    )

    expect(result.results.length).toBe(1)
    expect(result.results[0].action).toBe("global.kpis_main")
  })
})
