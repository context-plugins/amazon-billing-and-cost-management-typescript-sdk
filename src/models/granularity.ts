import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets the Amazon Web Services cost granularity to MONTHLY or DAILY, or HOURLY. If Granularity
 * isn't set, the response object doesn't include the Granularity, either MONTHLY or DAILY, or
 * HOURLY.
 */
export const Granularity = {
  Daily: "DAILY",
  Monthly: "MONTHLY",
  Hourly: "HOURLY",
} as const;
export type Granularity = (typeof Granularity)[keyof typeof Granularity] | (string & {});

export const granularitySchema: EnumSchema<Granularity> = s.enumOf<Granularity>(Granularity);
