import { randomUUID } from "node:crypto"
import { assistantResponseSchema } from "~/server/assistant/schemas"
import { getUserContext, enforceScope } from "~/server/assistant/context"
import { planAssistantQuery } from "~/server/assistant/planner"
import { executeAssistantPlan } from "~/server/assistant/executor"
import { renderAssistantResponse } from "~/server/assistant/render"

export const handleAssistantQuery = async (requestBody: unknown) => {
  const traceId = randomUUID()
  console.info(`[assistant] trace_id=${traceId} request received`)

  const context = getUserContext()
  const plan = await planAssistantQuery(requestBody, context, traceId)

  enforceScope(context, plan.applied_filters)

  const execution = await executeAssistantPlan(plan, context, traceId)
  const response = renderAssistantResponse(plan, execution, traceId)

  assistantResponseSchema.parse(response)

  return response
}
