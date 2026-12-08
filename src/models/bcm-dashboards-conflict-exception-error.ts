import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmDashboardsConflictExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDashboardsConflictExceptionErrorSchema: Schema<BcmDashboardsConflictExceptionError> =
  s.object<BcmDashboardsConflictExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
