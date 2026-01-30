import type { DataClient } from "~/server/assistant/data/index"
import type { ActionName, Filters } from "~/types/assistant"

const buildKpis = () => [
  { label: "Revenue", value: "$1.24M", delta: "+4.2%" },
  { label: "Units", value: "312K", delta: "+1.8%" },
  { label: "Margin", value: "34.1%", delta: "+0.6%" },
]

const buildWeekly = () => ({
  labels: ["W1", "W2", "W3", "W4", "W5", "W6"],
  series: [
    { name: "Revenue", points: [180, 195, 210, 205, 225, 240] },
    { name: "Units", points: [48, 50, 53, 52, 55, 58] },
  ],
})

const buildChannel = () => ({
  channels: [
    { name: "WEB", value: "$780K", delta: "+3.1%" },
    { name: "INSTORE", value: "$460K", delta: "+5.0%" },
  ],
})

const buildTable = (label: string) => ({
  columns: [label, "Revenue", "Units", "Margin"],
  rows: [
    ["Aurora", "$420K", 110000, "33.2%"],
    ["Sunshine", "$360K", 98000, "35.1%"],
    ["Vista", "$250K", 72000, "34.0%"],
  ],
})

const buildSearchResults = (type: "brand" | "category", query?: string) => ({
  type,
  query: query ?? "",
  matches: [
    { id: `${type}-01`, name: `${query ?? ""} Aurora`.trim() },
    { id: `${type}-02`, name: `${query ?? ""} Sunshine`.trim() },
    { id: `${type}-03`, name: `${query ?? ""} Vista`.trim() },
  ],
})

const resolveData = (action: ActionName, params: Record<string, unknown>) => {
  switch (action) {
    case "global.kpis_main":
      return { kpis: buildKpis() }
    case "global.evolution_weekly":
      return buildWeekly()
    case "global.kpi_by_channel":
      return buildChannel()
    case "global.table_brand":
      return buildTable("Brand")
    case "global.table_category":
      return buildTable("Category")
    case "filters.search_brand":
      return buildSearchResults("brand", params.query as string | undefined)
    case "filters.search_category":
      return buildSearchResults("category", params.query as string | undefined)
    default:
      return { message: "No mock data available" }
  }
}

export const createMockDataClient = (): DataClient => {
  return {
    async execute(
      action: ActionName,
      filters: Filters,
      params: Record<string, unknown>,
      _context,
      _traceId,
    ) {
      return {
        action,
        data: {
          ...resolveData(action, params),
          filters,
        },
      }
    },
  }
}
