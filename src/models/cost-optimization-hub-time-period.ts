import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CostOptimizationHubTimePeriod = {
  /**
   * The beginning of the time period (inclusive). Specify the date in ISO 8601 format, such as
   * 2024-01-01.
   */
  start: string;
  /**
   * The end of the time period (exclusive). Specify the date in ISO 8601 format, such as
   * 2024-12-31.
   */
  end: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costOptimizationHubTimePeriodSchema: Schema<CostOptimizationHubTimePeriod> =
  s.object<CostOptimizationHubTimePeriod>(
    {
      start: s.string(),
      end: s.string(),
    },
    { additionalProperties: s.json() },
  );
