import type { AssistantPlan, AssistantResponse, KpiTile, Widget } from "~/types/assistant"
import type { ExecutionResult } from "~/server/assistant/executor"

const buildKpiWidget = (title: string, kpis: KpiTile[]): Widget => ({
  type: "kpi_tiles",
  title,
  items: kpis,
})

const buildLineChartWidget = (title: string, labels: string[], series: Array<{ name: string; points: number[] }>): Widget => ({
  type: "line_chart",
  title,
  labels,
  series,
})

const buildTableWidget = (title: string, columns: string[], rows: Array<Array<string | number>>): Widget => ({
  type: "table",
  title,
  columns,
  rows,
})

const summarizeKpis = (kpis: KpiTile[]) =>
  kpis.map((kpi) => `${kpi.label}: ${kpi.value}${kpi.delta ? ` (${kpi.delta})` : ""}`).join(", ")

export const renderAssistantResponse = (
  plan: AssistantPlan,
  execution: ExecutionResult,
  traceId: string,
): AssistantResponse => {
  const widgets: Widget[] = []
  const bullets: string[] = []

  for (const result of execution.results) {
    switch (result.action) {
      case "global.kpis_main": {
        const kpis = (result.data as { kpis?: KpiTile[] }).kpis ?? []
        if (kpis.length) {
          widgets.push(buildKpiWidget("Main KPIs", kpis))
          bullets.push(`Main KPIs: ${summarizeKpis(kpis)}`)
        }
        break
      }
      case "global.evolution_weekly": {
        const { labels = [], series = [] } = result.data as {
          labels?: string[]
          series?: Array<{ name: string; points: number[] }>
        }
        if (labels.length && series.length) {
          widgets.push(buildLineChartWidget("Weekly evolution", labels, series))
          bullets.push("Weekly evolution chart added.")
        }
        break
      }
      case "global.kpi_by_channel": {
        const { channels = [] } = result.data as {
          channels?: Array<{ name: string; value: string; delta?: string }>
        }
        if (channels.length) {
          const rows = channels.map((channel) => [channel.name, channel.value, channel.delta ?? "-"])
          widgets.push(buildTableWidget("KPIs by channel", ["Channel", "Value", "Delta"], rows))
          bullets.push("KPIs by channel table added.")
        }
        break
      }
      case "global.table_brand": {
        const { columns = [], rows = [] } = result.data as { columns?: string[]; rows?: Array<Array<string | number>> }
        if (columns.length && rows.length) {
          widgets.push(buildTableWidget("KPIs by brand", columns, rows))
          bullets.push("Brand table added.")
        }
        break
      }
      case "global.table_category": {
        const { columns = [], rows = [] } = result.data as { columns?: string[]; rows?: Array<Array<string | number>> }
        if (columns.length && rows.length) {
          widgets.push(buildTableWidget("KPIs by category", columns, rows))
          bullets.push("Category table added.")
        }
        break
      }
      case "filters.search_brand": {
        const { matches = [] } = result.data as { matches?: Array<{ name: string }> }
        if (matches.length) {
          bullets.push(`Brand search results: ${matches.map((match) => match.name).join(", ")}`)
        }
        break
      }
      case "filters.search_category": {
        const { matches = [] } = result.data as { matches?: Array<{ name: string }> }
        if (matches.length) {
          bullets.push(`Category search results: ${matches.map((match) => match.name).join(", ")}`)
        }
        break
      }
      default:
        break
    }
  }

  const answerLines = [
    "Here is a quick summary:",
    ...bullets.map((line) => `- ${line}`),
  ]

  return {
    answer: answerLines.join("\n"),
    widgets,
    applied_filters: plan.applied_filters,
    trace_id: traceId,
  }
}
