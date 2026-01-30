import { createError } from "h3"
import { ACTION_CATALOG } from "~/server/assistant/actions"
import { getLlmAdapter } from "~/server/assistant/llm"
import { filtersSchema, planSchema } from "~/server/assistant/schemas"
import type { AssistantPlan } from "~/types/assistant"
import type { AssistantRequestSchema } from "~/server/assistant/schemas"
import type { UserContext } from "~/server/assistant/context"
import { useRuntimeConfig } from "#imports"

const SQL_PATTERNS = [/\bselect\b/i, /\bfrom\b/i, /\bjoin\b/i, /\bwhere\b/i]

const assertNoSql = (payload: unknown) => {
  const text = JSON.stringify(payload).toLowerCase()
  if (SQL_PATTERNS.some((pattern) => pattern.test(text))) {
    throw createError({
      statusCode: 400,
      statusMessage: "Plan contains forbidden SQL content",
    })
  }
}

const mergeFilters = (planFilters: unknown, requestFilters: unknown) => {
  return filtersSchema.parse({
    ...(planFilters ?? {}),
    ...(requestFilters ?? {}),
  })
}

export const planAssistantQuery = async (
  request: AssistantRequestSchema,
  context: UserContext,
  traceId: string,
): Promise<AssistantPlan> => {
  const config = useRuntimeConfig()
  const adapter = getLlmAdapter(config.assistant)

  const rawPlan = await adapter.generatePlan({
    query: request.query,
    filters: request.filters,
    conversation: request.conversation,
    actions: Object.values(ACTION_CATALOG),
    responseStyle: "concise",
    traceId,
    context,
  })

  assertNoSql(rawPlan)

  const parsedPlan = planSchema.parse(rawPlan)
  const appliedFilters = mergeFilters(parsedPlan.applied_filters, request.filters)

  return {
    ...parsedPlan,
    applied_filters: appliedFilters,
  }
}
