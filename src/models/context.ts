import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The context for the call to GetDimensionValues. This can be RESERVATIONS or COST_AND_USAGE. The
 * default value is COST_AND_USAGE. If the context is set to RESERVATIONS, the resulting dimension
 * values can be used in the GetReservationUtilization operation. If the context is set to
 * COST_AND_USAGE, the resulting dimension values can be used in the GetCostAndUsage operation. If
 * you set the context to COST_AND_USAGE, you can use the following dimensions for searching: AZ -
 * The Availability Zone. An example is us-east-1a. BILLING_ENTITY - The Amazon Web Services seller
 * that your account is with. Poss
 */
export const Context = {
  CostAndUsage: "COST_AND_USAGE",
  Reservations: "RESERVATIONS",
  SavingsPlans: "SAVINGS_PLANS",
} as const;
export type Context = (typeof Context)[keyof typeof Context] | (string & {});

export const contextSchema: EnumSchema<Context> = s.enumOf<Context>(Context);
