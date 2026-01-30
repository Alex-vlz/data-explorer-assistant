import type { LlmAdapter, LlmPlanInput } from "~/server/assistant/llm/index"

export type OpenAiConfig = {
  apiKey: string
  baseUrl?: string
  model?: string
}

const DEFAULT_MODEL = "gpt-4o-mini"
const DEFAULT_BASE_URL = "https://api.openai.com/v1"

const buildSystemPrompt = (input: LlmPlanInput) => {
  const actionList = input.actions
    .map((action) => `- ${action.action}: ${action.description}`)
    .join("\n")

  return [
    "You are an assistant that generates plans for analytics queries.",
    "Return ONLY strict JSON with the exact plan schema:",
    "{ intent, applied_filters, plan: [{ action, params? }], response_style }",
    "Never include SQL or raw queries.",
    "Use only these actions:",
    actionList,
  ].join("\n")
}

const buildUserPrompt = (input: LlmPlanInput) => {
  return [
    `User query: ${input.query}`,
    `Existing filters: ${JSON.stringify(input.filters ?? {})}`,
    `Response style: ${input.responseStyle}`,
  ].join("\n")
}

export const createOpenAiLlm = (config: OpenAiConfig): LlmAdapter => {
  return {
    async generatePlan(input: LlmPlanInput) {
      const response = await fetch(`${config.baseUrl ?? DEFAULT_BASE_URL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${config.apiKey}`,
        },
        body: JSON.stringify({
          model: config.model ?? DEFAULT_MODEL,
          temperature: 0.2,
          messages: [
            { role: "system", content: buildSystemPrompt(input) },
            { role: "user", content: buildUserPrompt(input) },
          ],
        }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`OpenAI request failed: ${response.status} ${errorText}`)
      }

      const data = await response.json()
      const content = data.choices?.[0]?.message?.content

      if (!content || typeof content !== "string") {
        throw new Error("OpenAI response missing content")
      }

      return JSON.parse(content)
    },
  }
}
