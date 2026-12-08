import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvoicingAccessDeniedException = {
  message?: string;
  /** You don't have sufficient access to perform this action. */
  resourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoicingAccessDeniedExceptionSchema: Schema<InvoicingAccessDeniedException> =
  s.object<InvoicingAccessDeniedException>(
    {
      message: s.optional(s.string()),
      resourceName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
