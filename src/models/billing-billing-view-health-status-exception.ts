import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingBillingViewHealthStatusException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingBillingViewHealthStatusExceptionSchema: Schema<BillingBillingViewHealthStatusException> =
  s.object<BillingBillingViewHealthStatusException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
