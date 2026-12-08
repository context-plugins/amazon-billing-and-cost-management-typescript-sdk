import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bcmRecommendedActionsValidationExceptionFieldSchema,
  type BcmRecommendedActionsValidationExceptionField,
} from "./bcm-recommended-actions-validation-exception-field.js";
import { reasonCannotParseSchema, type ReasonCannotParse } from "./reason-cannot-parse.js";

export type BcmRecommendedActionsValidationExceptionError = {
  message: string;
  /** Provides a single, overarching explanation for the validation failure. */
  reason: ReasonCannotParse;
  /** Lists each problematic field and why it failed validation. */
  fieldList?: BcmRecommendedActionsValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmRecommendedActionsValidationExceptionErrorSchema: Schema<BcmRecommendedActionsValidationExceptionError> =
  s.object<BcmRecommendedActionsValidationExceptionError>(
    {
      message: s.string(),
      reason: reasonCannotParseSchema,
      fieldList: s.optional(s.array(s.lazy(() => bcmRecommendedActionsValidationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
