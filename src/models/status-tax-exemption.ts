import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tax exemption status. */
export const StatusTaxExemption = {
  None: "None",
  Valid: "Valid",
  Expired: "Expired",
  Pending: "Pending",
} as const;
export type StatusTaxExemption = (typeof StatusTaxExemption)[keyof typeof StatusTaxExemption] | (string & {});

export const statusTaxExemptionSchema: EnumSchema<StatusTaxExemption> =
  s.enumOf<StatusTaxExemption>(StatusTaxExemption);
