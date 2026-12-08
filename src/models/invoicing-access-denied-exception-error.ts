import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvoicingAccessDeniedExceptionError = {
  message?: string;
  /** You don't have sufficient access to perform this action. */
  resourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoicingAccessDeniedExceptionErrorSchema: Schema<InvoicingAccessDeniedExceptionError> =
  s.object<InvoicingAccessDeniedExceptionError>(
    {
      message: s.optional(s.string()),
      resourceName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
