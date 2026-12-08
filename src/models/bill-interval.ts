import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillInterval = {
  /** The start date and time of the interval. */
  start?: string;
  /** The end date and time of the interval. */
  end?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billIntervalSchema: Schema<BillInterval> = s.object<BillInterval>(
  {
    start: s.optional(s.string()),
    end: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
