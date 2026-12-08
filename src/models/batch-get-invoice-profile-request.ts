import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetInvoiceProfileRequest = {
  /** Retrieves the corresponding invoice profile data for these account IDs. */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetInvoiceProfileRequestSchema: Schema<BatchGetInvoiceProfileRequest> =
  s.object<BatchGetInvoiceProfileRequest>(
    {
      accountIds: s.array(s.string()),
      _keysMap: {
        accountIds: "AccountIds",
      },
    },
    { additionalProperties: s.json() },
  );
