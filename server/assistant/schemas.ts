import { z } from "zod"

const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/)

export const filtersSchema = z.object({
  retailer: z.string().min(1),
  analysisStartDate: dateSchema,
  analysisEndDate: dateSchema,
  comparisonStartDate: dateSchema.optional(),
  comparisonEndDate: dateSchema.optional(),
  channels: z.array(z.string().min(1)).optional(),
  includeReturns: z.boolean().optional(),
  brand: z.array(z.string().min(1)).optional(),
  idCategories: z.array(z.string().min(1)).optional(),
  products: z.array(z.string().min(1)).optional(),
  limit: z.number().int().positive().optional(),
})

export const actionNameSchema = z.enum([
  "global.kpis_main",
  "global.evolution_weekly",
  "global.kpi_by_channel",
  "global.table_brand",
  "global.table_category",
  "filters.search_brand",
  "filters.search_category",
])

export const planStepSchema = z.object({
  action: actionNameSchema,
  params: z.record(z.unknown()).optional(),
})

export const planSchema = z.object({
  intent: z.string().min(1),
  applied_filters: filtersSchema,
  plan: z.array(planStepSchema).min(1),
  response_style: z.enum(["concise", "detailed"]),
})

export const conversationMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1),
})

export const conversationStateSchema = z.object({
  id: z.string().min(1).optional(),
  messages: z.array(conversationMessageSchema).optional(),
})

export const assistantRequestSchema = z.object({
  query: z.string().min(1),
  filters: filtersSchema.optional(),
  conversation: conversationStateSchema.optional(),
})

export const kpiTileSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
  delta: z.string().min(1).optional(),
})

export const kpiWidgetSchema = z.object({
  type: z.literal("kpi_tiles"),
  title: z.string().min(1),
  items: z.array(kpiTileSchema).min(1),
})

export const lineChartSeriesSchema = z.object({
  name: z.string().min(1),
  points: z.array(z.number()),
})

export const lineChartWidgetSchema = z.object({
  type: z.literal("line_chart"),
  title: z.string().min(1),
  labels: z.array(z.string().min(1)).min(1),
  series: z.array(lineChartSeriesSchema).min(1),
})

export const tableWidgetSchema = z.object({
  type: z.literal("table"),
  title: z.string().min(1),
  columns: z.array(z.string().min(1)).min(1),
  rows: z.array(z.array(z.union([z.string(), z.number()]))).min(1),
})

export const widgetSchema = z.union([
  kpiWidgetSchema,
  lineChartWidgetSchema,
  tableWidgetSchema,
])

export const assistantResponseSchema = z.object({
  answer: z.string().min(1),
  widgets: z.array(widgetSchema),
  applied_filters: filtersSchema,
  trace_id: z.string().min(1),
})

export type FiltersSchema = z.infer<typeof filtersSchema>
export type AssistantRequestSchema = z.infer<typeof assistantRequestSchema>
export type AssistantPlanSchema = z.infer<typeof planSchema>
export type AssistantResponseSchema = z.infer<typeof assistantResponseSchema>
