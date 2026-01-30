import type { ActionName } from "~/types/assistant"

export type ActionDefinition = {
  action: ActionName
  description: string
  dataMethod: string
}

export const ACTION_CATALOG: Record<ActionName, ActionDefinition> = {
  "global.kpis_main": {
    action: "global.kpis_main",
    description: "Get the main KPI tiles for the current filters.",
    dataMethod: "getMainsKpi",
  },
  "global.evolution_weekly": {
    action: "global.evolution_weekly",
    description: "Get weekly evolution time series for the current filters.",
    dataMethod: "getEvolutionWeekly",
  },
  "global.kpi_by_channel": {
    action: "global.kpi_by_channel",
    description: "Get KPIs split by channel for the current filters.",
    dataMethod: "getKpiByChannel",
  },
  "global.table_brand": {
    action: "global.table_brand",
    description: "Get a table of KPIs by brand.",
    dataMethod: "getTableByBrand",
  },
  "global.table_category": {
    action: "global.table_category",
    description: "Get a table of KPIs by category.",
    dataMethod: "getTableByCategory",
  },
  "filters.search_brand": {
    action: "filters.search_brand",
    description: "Search brands matching a user query.",
    dataMethod: "searchBrand",
  },
  "filters.search_category": {
    action: "filters.search_category",
    description: "Search categories matching a user query.",
    dataMethod: "searchCategory",
  },
}

export const ACTION_NAMES = Object.keys(ACTION_CATALOG) as ActionName[]
