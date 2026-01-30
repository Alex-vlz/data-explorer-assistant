<script setup lang="ts">
import type { ChatMessage } from "~/composables/useAssistantChat"

const props = defineProps<{
  messages: ChatMessage[]
  pending: boolean
  error: string | null
}>()

const emit = defineEmits<{
  (event: "send", value: string): void
}>()

const input = ref("")

const onSubmit = () => {
  if (!input.value.trim()) return
  emit("send", input.value)
  input.value = ""
}
</script>

<template>
  <section class="assistant-card">
    <header class="assistant-card__header">
      <h2>Assistant chat</h2>
      <span v-if="pending" class="assistant-pill">Thinking…</span>
    </header>

    <div class="assistant-chat__messages">
      <p v-if="!messages.length" class="assistant-muted">
        Ask a question about KPIs, trends, brands, or categories.
      </p>
      <div v-for="message in messages" :key="message.id" class="assistant-chat__message">
        <div class="assistant-chat__role">{{ message.role }}</div>
        <pre class="assistant-chat__content">{{ message.content }}</pre>
        <div v-if="message.traceId" class="assistant-chat__trace">trace_id: {{ message.traceId }}</div>
      </div>
    </div>

    <form class="assistant-chat__input" @submit.prevent="onSubmit">
      <input v-model="input" type="text" placeholder="Ask about KPIs, trends, or filters" />
      <button type="submit" :disabled="pending">Send</button>
    </form>
    <p v-if="error" class="assistant-error">{{ error }}</p>
  </section>
</template>

<style scoped>
.assistant-card {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  background: #fff;
}
.assistant-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.assistant-pill {
  font-size: 12px;
  background: #eef2ff;
  color: #4338ca;
  padding: 4px 8px;
  border-radius: 999px;
}
.assistant-chat__messages {
  display: grid;
  gap: 12px;
  max-height: 360px;
  overflow-y: auto;
  padding-right: 8px;
}
.assistant-chat__message {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 12px;
  background: #f8fafc;
}
.assistant-chat__role {
  font-size: 12px;
  text-transform: uppercase;
  color: #64748b;
  margin-bottom: 4px;
}
.assistant-chat__content {
  white-space: pre-wrap;
  font-family: inherit;
  margin: 0;
}
.assistant-chat__trace {
  margin-top: 6px;
  font-size: 11px;
  color: #94a3b8;
}
.assistant-chat__input {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}
.assistant-chat__input input {
  flex: 1;
  border: 1px solid #cbd5f5;
  border-radius: 8px;
  padding: 8px 10px;
}
.assistant-chat__input button {
  border: none;
  background: #4f46e5;
  color: #fff;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
}
.assistant-chat__input button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.assistant-error {
  margin-top: 8px;
  color: #dc2626;
  font-size: 13px;
}
.assistant-muted {
  color: #94a3b8;
}
</style>
