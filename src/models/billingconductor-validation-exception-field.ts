import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingconductorValidationExceptionField = {
  /** The field name. */
  name: string;
  /** The message describing why the field failed validation. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingconductorValidationExceptionFieldSchema: Schema<BillingconductorValidationExceptionField> =
  s.object<BillingconductorValidationExceptionField>(
    {
      name: s.string(),
      message: s.string(),
      _keysMap: {
        name: "Name",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
