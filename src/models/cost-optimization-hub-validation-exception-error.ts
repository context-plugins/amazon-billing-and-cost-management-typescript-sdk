import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonFieldValidationFailedSchema,
  type ReasonFieldValidationFailed,
} from "./reason-field-validation-failed.js";
import {
  validationExceptionDetailSchema,
  type ValidationExceptionDetail,
} from "./validation-exception-detail.js";

export type CostOptimizationHubValidationExceptionError = {
  message: string;
  /** The reason for the validation exception. */
  reason?: ReasonFieldValidationFailed;
  /** The list of fields that are invalid. */
  fields?: ValidationExceptionDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costOptimizationHubValidationExceptionErrorSchema: Schema<CostOptimizationHubValidationExceptionError> =
  s.object<CostOptimizationHubValidationExceptionError>(
    {
      message: s.string(),
      reason: s.optional(s.lazy(() => reasonFieldValidationFailedSchema)),
      fields: s.optional(s.array(s.lazy(() => validationExceptionDetailSchema))),
    },
    { additionalProperties: s.json() },
  );
