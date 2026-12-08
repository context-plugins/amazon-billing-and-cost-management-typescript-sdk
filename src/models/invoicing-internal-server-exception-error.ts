import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvoicingInternalServerExceptionError = {
  /** The processing request failed because of an unknown error, exception, or failure. */
  retryAfterSeconds?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoicingInternalServerExceptionErrorSchema: Schema<InvoicingInternalServerExceptionError> =
  s.object<InvoicingInternalServerExceptionError>(
    {
      retryAfterSeconds: s.optional(s.int()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
