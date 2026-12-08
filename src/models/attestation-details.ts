import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attestationValueSchema, type AttestationValue } from "./attestation-value.js";
import { investmentDistributionSchema, type InvestmentDistribution } from "./investment-distribution.js";

export type AttestationDetails = {
  /** Exactly one member is set. */
  attestationValue: AttestationValue;
  /**
   * The distribution of the resulting investment across the eligible investment accounts on the
   * contract. If you omit this value, the full investment is allocated to the single eligible
   * investment account on the contract. This value is required when multiple investment accounts
   * are eligible. When you provide this value, the sum of all distributions must equal the
   * resulting monetary investment value (the attested amount, or the value computed from the
   * attested quantities using the investment multipliers). The list contains at most 200
   * distributions.
   */
  investmentDistributions?: InvestmentDistribution[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attestationDetailsSchema: Schema<AttestationDetails> = s.object<AttestationDetails>(
  {
    attestationValue: attestationValueSchema,
    investmentDistributions: s.optional(s.array(s.lazy(() => investmentDistributionSchema))),
  },
  { additionalProperties: s.json() },
);
