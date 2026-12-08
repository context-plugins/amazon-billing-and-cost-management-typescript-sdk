import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmDashboardsConflictException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDashboardsConflictExceptionSchema: Schema<BcmDashboardsConflictException> =
  s.object<BcmDashboardsConflictException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
