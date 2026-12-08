import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authoritySchema, type Authority } from "./authority.js";
import { statusTaxExemptionSchema, type StatusTaxExemption } from "./status-tax-exemption.js";
import { taxExemptionTypeSchema, type TaxExemptionType } from "./tax-exemption-type.js";

export type TaxExemption = {
  authority: Authority;
  taxExemptionType: TaxExemptionType;
  /** The tax exemption effective date. */
  effectiveDate?: string;
  /** The tax exemption expiration date. */
  expirationDate?: string;
  /** The tax exemption recording time in the TaxSettings system. */
  systemEffectiveDate?: string;
  /** The tax exemption status. */
  status?: StatusTaxExemption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxExemptionSchema: Schema<TaxExemption> = s.object<TaxExemption>(
  {
    authority: authoritySchema,
    taxExemptionType: taxExemptionTypeSchema,
    effectiveDate: s.optional(s.string()),
    expirationDate: s.optional(s.string()),
    systemEffectiveDate: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusTaxExemptionSchema)),
  },
  { additionalProperties: s.json() },
);
