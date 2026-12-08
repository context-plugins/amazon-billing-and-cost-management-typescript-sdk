import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnterpriseSupportTimePeriod = {
  /** The begin date of the time period. */
  beginDate: string;
  /** The end date of the time period. */
  endDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enterpriseSupportTimePeriodSchema: Schema<EnterpriseSupportTimePeriod> =
  s.object<EnterpriseSupportTimePeriod>(
    {
      beginDate: s.string(),
      endDate: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
