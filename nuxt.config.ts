// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    assistant: {
      llmProvider: process.env.NUXT_ASSISTANT_LLM_PROVIDER ?? 'fake',
      openaiApiKey: process.env.NUXT_ASSISTANT_OPENAI_API_KEY,
      openaiBaseUrl: process.env.NUXT_ASSISTANT_OPENAI_BASE_URL,
      openaiModel: process.env.NUXT_ASSISTANT_OPENAI_MODEL,
      dataClient: process.env.NUXT_ASSISTANT_DATA_CLIENT ?? 'mock',
    },
  },
})
