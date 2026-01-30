<script setup lang="ts">
import { useAssistantChat } from "~/composables/useAssistantChat"

const {
  messages,
  widgets,
  appliedFilters,
  pending,
  error,
  lastTraceId,
  sendMessage,
} = useAssistantChat()

const handleSend = (value: string) => {
  sendMessage(value)
}
</script>

<template>
  <main class="assistant-page">
    <header class="assistant-page__header">
      <div>
        <h1>Assistant</h1>
        <p class="assistant-muted">Chat with data and generate KPI widgets.</p>
      </div>
      <div v-if="lastTraceId" class="assistant-trace">trace_id: {{ lastTraceId }}</div>
    </header>

    <div class="assistant-page__grid">
      <AssistantChat :messages="messages" :pending="pending" :error="error" @send="handleSend" />
      <AssistantFilters v-model:filters="appliedFilters" />
    </div>

    <div class="assistant-page__widgets">
      <AssistantWidgets :widgets="widgets" />
    </div>
  </main>
</template>

<style scoped>
.assistant-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 16px 48px;
  font-family: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: #f1f5f9;
  min-height: 100vh;
}
.assistant-page__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 20px;
}
.assistant-page__grid {
  display: grid;
  gap: 16px;
  grid-template-columns: minmax(0, 2fr) minmax(280px, 1fr);
}
.assistant-page__widgets {
  margin-top: 16px;
}
.assistant-muted {
  color: #64748b;
}
.assistant-trace {
  font-size: 12px;
  color: #94a3b8;
}
@media (max-width: 960px) {
  .assistant-page__grid {
    grid-template-columns: 1fr;
  }
}
</style>
