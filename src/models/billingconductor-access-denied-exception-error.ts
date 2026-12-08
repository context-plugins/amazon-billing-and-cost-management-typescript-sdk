import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingconductorAccessDeniedExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingconductorAccessDeniedExceptionErrorSchema: Schema<BillingconductorAccessDeniedExceptionError> =
  s.object<BillingconductorAccessDeniedExceptionError>(
    {
      message: s.string(),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
