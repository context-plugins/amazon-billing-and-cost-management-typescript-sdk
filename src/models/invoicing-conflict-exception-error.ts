import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvoicingConflictExceptionError = {
  message?: string;
  /** The identifier of the resource that caused the conflict. */
  resourceId?: string;
  /** The type of resource that caused the conflict. */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoicingConflictExceptionErrorSchema: Schema<InvoicingConflictExceptionError> =
  s.object<InvoicingConflictExceptionError>(
    {
      message: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
