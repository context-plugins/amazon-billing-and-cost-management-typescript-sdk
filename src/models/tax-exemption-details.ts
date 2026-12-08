import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taxExemptionSchema, type TaxExemption } from "./tax-exemption.js";

export type TaxExemptionDetails = {
  /** Tax exemptions. */
  taxExemptions?: TaxExemption[];
  /**
   * The indicator if the tax exemption is inherited from the consolidated billing family management
   * account.
   */
  heritageObtainedDetails?: boolean;
  /** The consolidated billing family management account the tax exemption inherited from. */
  heritageObtainedParentEntity?: string;
  /** The reason of the heritage inheritance. */
  heritageObtainedReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxExemptionDetailsSchema: Schema<TaxExemptionDetails> = s.object<TaxExemptionDetails>(
  {
    taxExemptions: s.optional(s.array(s.lazy(() => taxExemptionSchema))),
    heritageObtainedDetails: s.optional(s.boolean()),
    heritageObtainedParentEntity: s.optional(s.string()),
    heritageObtainedReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
