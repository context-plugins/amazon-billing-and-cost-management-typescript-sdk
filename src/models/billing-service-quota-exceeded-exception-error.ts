import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingServiceQuotaExceededExceptionError = {
  message: string;
  /** The ID of the resource. */
  resourceId: string;
  /** The type of Amazon Web Services resource. */
  resourceType: string;
  /** The container for the serviceCode. */
  serviceCode: string;
  /** The container for the quotaCode. */
  quotaCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingServiceQuotaExceededExceptionErrorSchema: Schema<BillingServiceQuotaExceededExceptionError> =
  s.object<BillingServiceQuotaExceededExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      serviceCode: s.string(),
      quotaCode: s.string(),
    },
    { additionalProperties: s.json() },
  );
