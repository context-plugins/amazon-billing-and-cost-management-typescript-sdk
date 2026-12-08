import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmDashboardsServiceQuotaExceededExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDashboardsServiceQuotaExceededExceptionErrorSchema: Schema<BcmDashboardsServiceQuotaExceededExceptionError> =
  s.object<BcmDashboardsServiceQuotaExceededExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
