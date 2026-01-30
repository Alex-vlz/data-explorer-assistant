import { ref, computed } from "vue"
import type {
  AssistantRequest,
  AssistantResponse,
  AssistantConversationMessage,
  Filters,
  Widget,
} from "~/types/assistant"

export type ChatMessage = AssistantConversationMessage & {
  id: string
  traceId?: string
}

const buildDefaultFilters = (): Filters => ({
  retailer: "north-mart",
  analysisStartDate: "2025-01-01",
  analysisEndDate: "2025-01-31",
  channels: ["WEB", "INSTORE"],
  includeReturns: true,
  limit: 10,
})

const buildConversationState = (messages: ChatMessage[]) => ({
  id: "local",
  messages: messages.map(({ role, content }) => ({ role, content })),
})

const normalizeFilters = (filters: Filters): Filters => {
  const normalized: Filters = { ...filters }

  if (!normalized.comparisonStartDate) delete normalized.comparisonStartDate
  if (!normalized.comparisonEndDate) delete normalized.comparisonEndDate
  if (!normalized.channels || normalized.channels.length === 0) delete normalized.channels
  if (!normalized.brand || normalized.brand.length === 0) delete normalized.brand
  if (!normalized.idCategories || normalized.idCategories.length === 0) delete normalized.idCategories
  if (!normalized.products || normalized.products.length === 0) delete normalized.products
  if (!normalized.limit || Number.isNaN(normalized.limit)) delete normalized.limit

  return normalized
}

export const useAssistantChat = () => {
  const messages = ref<ChatMessage[]>([])
  const widgets = ref<Widget[]>([])
  const appliedFilters = ref<Filters>(buildDefaultFilters())
  const pending = ref(false)
  const error = ref<string | null>(null)
  const lastTraceId = ref<string | null>(null)
  const { $fetch } = useNuxtApp()

  const addMessage = (message: Omit<ChatMessage, "id">) => {
    messages.value.push({
      ...message,
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    })
  }

  const sendMessage = async (content: string) => {
    const trimmed = content.trim()
    if (!trimmed || pending.value) return

    error.value = null
    addMessage({ role: "user", content: trimmed })
    pending.value = true

    const request: AssistantRequest = {
      query: trimmed,
      filters: normalizeFilters(appliedFilters.value),
      conversation: buildConversationState(messages.value),
    }

    try {
      const response = await $fetch<AssistantResponse>("/api/assistant/query", {
        method: "POST",
        body: request,
      })

      widgets.value = response.widgets
      appliedFilters.value = response.applied_filters
      lastTraceId.value = response.trace_id
      addMessage({ role: "assistant", content: response.answer, traceId: response.trace_id })
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to fetch assistant response."
    } finally {
      pending.value = false
    }
  }

  const resetConversation = () => {
    messages.value = []
    widgets.value = []
    error.value = null
    lastTraceId.value = null
  }

  const hasMessages = computed(() => messages.value.length > 0)

  return {
    messages,
    widgets,
    appliedFilters,
    pending,
    error,
    lastTraceId,
    hasMessages,
    sendMessage,
    resetConversation,
  }
}
