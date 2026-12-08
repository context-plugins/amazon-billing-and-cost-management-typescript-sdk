import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutTaxExemptionResponse = {
  /** The customer support case ID. */
  caseId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putTaxExemptionResponseSchema: Schema<PutTaxExemptionResponse> =
  s.object<PutTaxExemptionResponse>(
    {
      caseId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
