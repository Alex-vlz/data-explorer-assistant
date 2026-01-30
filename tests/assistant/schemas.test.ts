import { describe, expect, it } from "vitest"
import {
  assistantRequestSchema,
  planSchema,
  assistantResponseSchema,
} from "~/server/assistant/schemas"

describe("assistant schemas", () => {
  it("accepts a valid assistant request", () => {
    const result = assistantRequestSchema.parse({
      query: "Show main KPIs",
      filters: {
        retailer: "north-mart",
        analysisStartDate: "2025-01-01",
        analysisEndDate: "2025-01-31",
      },
    })

    expect(result.query).toBe("Show main KPIs")
  })

  it("validates plan shape", () => {
    const plan = planSchema.parse({
      intent: "Show KPIs",
      applied_filters: {
        retailer: "north-mart",
        analysisStartDate: "2025-01-01",
        analysisEndDate: "2025-01-31",
      },
      plan: [{ action: "global.kpis_main" }],
      response_style: "concise",
    })

    expect(plan.plan[0].action).toBe("global.kpis_main")
  })

  it("validates assistant response", () => {
    const response = assistantResponseSchema.parse({
      answer: "Here is a quick summary:\n- Main KPIs: Revenue: $1.2M",
      widgets: [
        {
          type: "kpi_tiles",
          title: "Main KPIs",
          items: [{ label: "Revenue", value: "$1.2M" }],
        },
      ],
      applied_filters: {
        retailer: "north-mart",
        analysisStartDate: "2025-01-01",
        analysisEndDate: "2025-01-31",
      },
      trace_id: "trace-123",
    })

    expect(response.widgets.length).toBe(1)
  })
})
