import { createError } from "h3"
import type { Filters } from "~/types/assistant"

export type UserContext = {
  userId: string
  tenantId: string
  roles: string[]
  allowedRetailers: string[]
  allowedBrands: string[]
}

export const getUserContext = (): UserContext => {
  return {
    userId: "user_demo_1",
    tenantId: "tenant_demo",
    roles: ["analyst"],
    allowedRetailers: ["north-mart", "city-mart"],
    allowedBrands: ["Aurora", "Sunshine", "Vista"],
  }
}

export const enforceScope = (context: UserContext, filters: Filters) => {
  if (!context.allowedRetailers.includes(filters.retailer)) {
    throw createError({
      statusCode: 403,
      statusMessage: "Retailer not allowed",
    })
  }

  if (filters.brand && filters.brand.some((value) => !context.allowedBrands.includes(value))) {
    throw createError({
      statusCode: 403,
      statusMessage: "Brand not allowed",
    })
  }
}
