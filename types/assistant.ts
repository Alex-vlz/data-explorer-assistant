export type Filters = {
  retailer: string
  analysisStartDate: string
  analysisEndDate: string
  comparisonStartDate?: string
  comparisonEndDate?: string
  channels?: string[]
  includeReturns?: boolean
  brand?: string[]
  idCategories?: string[]
  products?: string[]
  limit?: number
}

export type ActionName =
  | "global.kpis_main"
  | "global.evolution_weekly"
  | "global.kpi_by_channel"
  | "global.table_brand"
  | "global.table_category"
  | "filters.search_brand"
  | "filters.search_category"

export type AssistantPlanStep = {
  action: ActionName
  params?: Record<string, unknown>
}

export type AssistantPlan = {
  intent: string
  applied_filters: Filters
  plan: AssistantPlanStep[]
  response_style: "concise" | "detailed"
}

export type AssistantConversationMessage = {
  role: "user" | "assistant"
  content: string
}

export type AssistantConversationState = {
  id?: string
  messages?: AssistantConversationMessage[]
}

export type AssistantRequest = {
  query: string
  filters?: Filters
  conversation?: AssistantConversationState
}

export type KpiTile = {
  label: string
  value: string
  delta?: string
}

export type KpiWidget = {
  type: "kpi_tiles"
  title: string
  items: KpiTile[]
}

export type LineChartSeries = {
  name: string
  points: number[]
}

export type LineChartWidget = {
  type: "line_chart"
  title: string
  labels: string[]
  series: LineChartSeries[]
}

export type TableWidget = {
  type: "table"
  title: string
  columns: string[]
  rows: Array<Array<string | number>>
}

export type Widget = KpiWidget | LineChartWidget | TableWidget

export type AssistantResponse = {
  answer: string
  widgets: Widget[]
  applied_filters: Filters
  trace_id: string
}
