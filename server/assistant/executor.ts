import type { AssistantPlan } from "~/types/assistant"
import type { UserContext } from "~/server/assistant/context"
import type { DataClientResult } from "~/server/assistant/data"
import { getDataClient } from "~/server/assistant/data"

export type ExecutionResult = {
  results: DataClientResult[]
}

export const executeAssistantPlan = async (
  plan: AssistantPlan,
  context: UserContext,
  traceId: string,
): Promise<ExecutionResult> => {
  const client = getDataClient()
  const results: DataClientResult[] = []

  for (const step of plan.plan) {
    const result = await client.execute(
      step.action,
      plan.applied_filters,
      step.params ?? {},
      context,
      traceId,
    )
    results.push(result)
  }

  return { results }
}
