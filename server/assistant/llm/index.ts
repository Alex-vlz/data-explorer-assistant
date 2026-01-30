import type { AssistantConversationState, Filters } from "~/types/assistant"
import type { UserContext } from "~/server/assistant/context"
import { createFakeLlm } from "~/server/assistant/llm/fake"
import { createOpenAiLlm } from "~/server/assistant/llm/openai"
import type { ActionDefinition } from "~/server/assistant/actions"

export type LlmPlanInput = {
  query: string
  filters?: Filters
  conversation?: AssistantConversationState
  actions: ActionDefinition[]
  responseStyle: "concise" | "detailed"
  traceId: string
  context: UserContext
}

export type LlmAdapter = {
  generatePlan(input: LlmPlanInput): Promise<unknown>
}

export type AssistantRuntimeConfig = {
  llmProvider: "fake" | "openai"
  openaiApiKey?: string
  openaiBaseUrl?: string
  openaiModel?: string
  dataClient?: "mock" | "grpc"
}

export const getLlmAdapter = (config: AssistantRuntimeConfig): LlmAdapter => {
  if (config.llmProvider === "openai" && config.openaiApiKey) {
    return createOpenAiLlm({
      apiKey: config.openaiApiKey,
      baseUrl: config.openaiBaseUrl,
      model: config.openaiModel,
    })
  }

  return createFakeLlm()
}
