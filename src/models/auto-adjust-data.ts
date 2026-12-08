import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoAdjustTypeSchema, type AutoAdjustType } from "./auto-adjust-type.js";
import { historicalOptionsSchema, type HistoricalOptions } from "./historical-options.js";

export type AutoAdjustData = {
  /**
   * The string that defines whether your budget auto-adjusts based on historical or forecasted
   * data.
   */
  autoAdjustType: AutoAdjustType;
  historicalOptions?: HistoricalOptions;
  /** The last time that your budget was auto-adjusted. */
  lastAutoAdjustTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoAdjustDataSchema: Schema<AutoAdjustData> = s.object<AutoAdjustData>(
  {
    autoAdjustType: autoAdjustTypeSchema,
    historicalOptions: s.optional(s.lazy(() => historicalOptionsSchema)),
    lastAutoAdjustTime: s.optional(s.dateTime()),
    _keysMap: {
      autoAdjustType: "AutoAdjustType",
      historicalOptions: "HistoricalOptions",
      lastAutoAdjustTime: "LastAutoAdjustTime",
    },
  },
  { additionalProperties: s.json() },
);
