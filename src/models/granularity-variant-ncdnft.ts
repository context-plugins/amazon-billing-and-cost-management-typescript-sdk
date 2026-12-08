import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The time granularity of the retrieved data: HOURLY, DAILY, or MONTHLY. */
export const GranularityVariantNcdnft = {
  Hourly: "HOURLY",
  Daily: "DAILY",
  Monthly: "MONTHLY",
} as const;
export type GranularityVariantNcdnft =
  | (typeof GranularityVariantNcdnft)[keyof typeof GranularityVariantNcdnft]
  | (string & {});

export const granularityVariantNcdnftSchema: EnumSchema<GranularityVariantNcdnft> =
  s.enumOf<GranularityVariantNcdnft>(GranularityVariantNcdnft);
