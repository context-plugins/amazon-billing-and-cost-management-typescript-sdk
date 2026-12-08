import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amountSchema, type Amount } from "./amount.js";
import { attestationQuantitySchema, type AttestationQuantity } from "./attestation-quantity.js";

/** Exactly one member is set. */
export type AttestationValue = {
  attestationAmount?: Amount;
  /**
   * The value attested as one or more quantities, each with its own unit. The list contains at most
   * 50 quantities.
   */
  attestationQuantities?: AttestationQuantity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attestationValueSchema: Schema<AttestationValue> = s.object<AttestationValue>(
  {
    attestationAmount: s.optional(s.lazy(() => amountSchema)),
    attestationQuantities: s.optional(s.array(s.lazy(() => attestationQuantitySchema))),
  },
  { additionalProperties: s.json() },
);
