import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvoicingResourceNotFoundException = {
  message?: string;
  /** The resource could not be found. */
  resourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoicingResourceNotFoundExceptionSchema: Schema<InvoicingResourceNotFoundException> =
  s.object<InvoicingResourceNotFoundException>(
    {
      message: s.optional(s.string()),
      resourceName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
