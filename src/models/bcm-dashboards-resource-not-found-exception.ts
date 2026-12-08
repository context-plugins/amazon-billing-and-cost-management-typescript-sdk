import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmDashboardsResourceNotFoundException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDashboardsResourceNotFoundExceptionSchema: Schema<BcmDashboardsResourceNotFoundException> =
  s.object<BcmDashboardsResourceNotFoundException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
