import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { privatePricingAddendumSchema, type PrivatePricingAddendum } from "./private-pricing-addendum.js";

/** Exactly one member is set. */
export type ContractDetails = {
  privatePricingAddendum?: PrivatePricingAddendum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contractDetailsSchema: Schema<ContractDetails> = s.object<ContractDetails>(
  {
    privatePricingAddendum: s.optional(s.lazy(() => privatePricingAddendumSchema)),
  },
  { additionalProperties: s.json() },
);
