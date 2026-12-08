import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingconductorValidationExceptionFieldSchema,
  type BillingconductorValidationExceptionField,
} from "./billingconductor-validation-exception-field.js";
import {
  reasonUnknownoperationCannotparseSchema,
  type ReasonUnknownoperationCannotparse,
} from "./reason-unknownoperation-cannotparse.js";

export type BillingconductorValidationExceptionError = {
  message: string;
  /** The reason the request's validation failed. */
  reason?: ReasonUnknownoperationCannotparse;
  /** The fields that caused the error, if applicable. */
  fields?: BillingconductorValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingconductorValidationExceptionErrorSchema: Schema<BillingconductorValidationExceptionError> =
  s.object<BillingconductorValidationExceptionError>(
    {
      message: s.string(),
      reason: s.optional(s.lazy(() => reasonUnknownoperationCannotparseSchema)),
      fields: s.optional(s.array(s.lazy(() => billingconductorValidationExceptionFieldSchema))),
      _keysMap: {
        message: "Message",
        reason: "Reason",
        fields: "Fields",
      },
    },
    { additionalProperties: s.json() },
  );
