import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmDashboardsResourceNotFoundExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDashboardsResourceNotFoundExceptionErrorSchema: Schema<BcmDashboardsResourceNotFoundExceptionError> =
  s.object<BcmDashboardsResourceNotFoundExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
