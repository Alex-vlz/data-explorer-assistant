import type { LlmAdapter, LlmPlanInput } from "~/server/assistant/llm/index"
import type { AssistantPlan } from "~/types/assistant"

const normalizeQuery = (query: string) => query.toLowerCase()

const buildDefaultFilters = (input: LlmPlanInput) => {
  const defaultRetailer = input.context.allowedRetailers[0] ?? "north-mart"

  return {
    retailer: defaultRetailer,
    analysisStartDate: "2025-01-01",
    analysisEndDate: "2025-01-31",
    channels: ["WEB", "INSTORE"],
    includeReturns: true,
    limit: 10,
  }
}

const mergeFilters = (defaults: Record<string, unknown>, overrides?: Record<string, unknown>) => {
  return {
    ...defaults,
    ...(overrides ?? {}),
  }
}

const buildPlan = (input: LlmPlanInput): AssistantPlan => {
  const normalized = normalizeQuery(input.query)
  const steps: AssistantPlan["plan"] = []

  steps.push({ action: "global.kpis_main" })

  if (normalized.includes("trend") || normalized.includes("evolution") || normalized.includes("weekly")) {
    steps.push({ action: "global.evolution_weekly" })
  }

  if (normalized.includes("channel")) {
    steps.push({ action: "global.kpi_by_channel" })
  }

  if (normalized.includes("brand") && (normalized.includes("table") || normalized.includes("by brand"))) {
    steps.push({ action: "global.table_brand" })
  }

  if (normalized.includes("category") && (normalized.includes("table") || normalized.includes("by category"))) {
    steps.push({ action: "global.table_category" })
  }

  if (normalized.includes("search brand") || normalized.includes("find brand")) {
    steps.push({ action: "filters.search_brand", params: { query: input.query } })
  }

  if (normalized.includes("search category") || normalized.includes("find category")) {
    steps.push({ action: "filters.search_category", params: { query: input.query } })
  }

  const appliedFilters = mergeFilters(buildDefaultFilters(input), input.filters) as AssistantPlan["applied_filters"]

  return {
    intent: input.query,
    applied_filters: appliedFilters,
    plan: steps,
    response_style: input.responseStyle,
  }
}

export const createFakeLlm = (): LlmAdapter => {
  return {
    async generatePlan(input: LlmPlanInput) {
      return buildPlan(input)
    },
  }
}
