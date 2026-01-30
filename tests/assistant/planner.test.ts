import { describe, expect, it, vi } from "vitest"

vi.mock("#imports", () => ({
  useRuntimeConfig: () => ({
    assistant: {
      llmProvider: "fake",
    },
  }),
}))

describe("assistant planner", () => {
  it("builds a plan with merged filters", async () => {
    const { planAssistantQuery } = await import("~/server/assistant/planner")
    const { getUserContext } = await import("~/server/assistant/context")

    const plan = await planAssistantQuery(
      {
        query: "Show weekly trend by channel",
        filters: {
          retailer: "north-mart",
          analysisStartDate: "2025-01-01",
          analysisEndDate: "2025-01-31",
        },
      },
      getUserContext(),
      "trace-test",
    )

    expect(plan.plan.length).toBeGreaterThan(0)
    expect(plan.applied_filters.retailer).toBe("north-mart")
  })
})
