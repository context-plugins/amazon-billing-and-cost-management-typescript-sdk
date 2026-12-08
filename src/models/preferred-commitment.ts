import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentOptionPreferredCommitmentSchema,
  type PaymentOptionPreferredCommitment,
} from "./payment-option-preferred-commitment.js";
import { termSchema, type Term } from "./term.js";

export type PreferredCommitment = {
  /**
   * The preferred length of the commitment period. If the value is null, it will default to
   * ThreeYears (highest savings) where applicable.
   */
  term?: Term;
  /**
   * The preferred upfront payment structure for commitments. If the value is null, it will default
   * to AllUpfront (highest savings) where applicable.
   */
  paymentOption?: PaymentOptionPreferredCommitment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preferredCommitmentSchema: Schema<PreferredCommitment> = s.object<PreferredCommitment>(
  {
    term: s.optional(s.lazy(() => termSchema)),
    paymentOption: s.optional(s.lazy(() => paymentOptionPreferredCommitmentSchema)),
  },
  { additionalProperties: s.json() },
);
