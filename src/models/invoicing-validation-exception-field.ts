import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvoicingValidationExceptionField = {
  /** The input fails to satisfy the constraints specified by an Amazon Web Services service. */
  name: string;
  /** The input fails to satisfy the constraints specified by an Amazon Web Services service. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoicingValidationExceptionFieldSchema: Schema<InvoicingValidationExceptionField> =
  s.object<InvoicingValidationExceptionField>(
    {
      name: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
