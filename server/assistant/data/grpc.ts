import type { DataClient } from "~/server/assistant/data/index"

export const createGrpcDataClient = (): DataClient => {
  return {
    async execute() {
      throw new Error("gRPC data client not implemented yet. TODO: wire real service.")
    },
  }
}
