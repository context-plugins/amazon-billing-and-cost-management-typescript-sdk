import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmRecommendedActionsValidationExceptionField = {
  /** Provides the name of the field that failed validation. */
  name: string;
  /** Provides a message explaining why the field failed validation. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmRecommendedActionsValidationExceptionFieldSchema: Schema<BcmRecommendedActionsValidationExceptionField> =
  s.object<BcmRecommendedActionsValidationExceptionField>(
    {
      name: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
