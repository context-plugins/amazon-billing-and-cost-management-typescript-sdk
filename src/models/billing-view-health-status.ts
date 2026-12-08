import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCodeSchema, type StatusCode } from "./status-code.js";
import { statusReasonSchema, type StatusReason } from "./status-reason.js";

export type BillingViewHealthStatus = {
  /** The current health status code of the billing view. */
  statusCode?: StatusCode;
  /** A list of reasons explaining the current health status, if applicable. */
  statusReasons?: StatusReason[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingViewHealthStatusSchema: Schema<BillingViewHealthStatus> =
  s.object<BillingViewHealthStatus>(
    {
      statusCode: s.optional(s.lazy(() => statusCodeSchema)),
      statusReasons: s.optional(s.array(s.lazy(() => statusReasonSchema))),
    },
    { additionalProperties: s.json() },
  );
