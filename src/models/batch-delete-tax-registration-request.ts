import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDeleteTaxRegistrationRequest = {
  /** List of unique account identifiers. */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteTaxRegistrationRequestSchema: Schema<BatchDeleteTaxRegistrationRequest> =
  s.object<BatchDeleteTaxRegistrationRequest>(
    {
      accountIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
