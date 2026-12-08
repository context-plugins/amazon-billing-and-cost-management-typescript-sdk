import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingconductorThrottlingExceptionError = {
  message: string;
  /** Number of seconds you can safely retry after the call. */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingconductorThrottlingExceptionErrorSchema: Schema<BillingconductorThrottlingExceptionError> =
  s.object<BillingconductorThrottlingExceptionError>(
    {
      message: s.string(),
      retryAfterSeconds: s.optional(s.int()),
      _keysMap: {
        message: "Message",
        retryAfterSeconds: "RetryAfterSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
