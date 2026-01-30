import type { ActionName, Filters } from "~/types/assistant"
import type { UserContext } from "~/server/assistant/context"
import { createGrpcDataClient } from "~/server/assistant/data/grpc"
import { createMockDataClient } from "~/server/assistant/data/mock"
import { useRuntimeConfig } from "#imports"

export type DataClientResult = {
  action: ActionName
  data: unknown
}

export type DataClient = {
  execute: (
    action: ActionName,
    filters: Filters,
    params: Record<string, unknown>,
    context: UserContext,
    traceId: string,
  ) => Promise<DataClientResult>
}

export const getDataClient = (): DataClient => {
  const config = useRuntimeConfig()
  const selection = config.assistant?.dataClient ?? "mock"

  if (selection === "grpc") {
    return createGrpcDataClient()
  }

  return createMockDataClient()
}
