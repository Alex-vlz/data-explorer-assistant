import { createError, readBody } from "h3"
import { assistantRequestSchema } from "~/server/assistant/schemas"
import { handleAssistantQuery } from "~/server/assistant"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const parsed = assistantRequestSchema.safeParse(body)

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid assistant request",
      data: parsed.error.flatten(),
    })
  }

  return handleAssistantQuery(parsed.data)
})
