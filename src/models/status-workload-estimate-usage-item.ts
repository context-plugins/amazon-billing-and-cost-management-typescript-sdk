import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of this usage item. */
export const StatusWorkloadEstimateUsageItem = {
  Valid: "VALID",
  Invalid: "INVALID",
  Stale: "STALE",
} as const;
export type StatusWorkloadEstimateUsageItem =
  | (typeof StatusWorkloadEstimateUsageItem)[keyof typeof StatusWorkloadEstimateUsageItem]
  | (string & {});

export const statusWorkloadEstimateUsageItemSchema: EnumSchema<StatusWorkloadEstimateUsageItem> =
  s.enumOf<StatusWorkloadEstimateUsageItem>(StatusWorkloadEstimateUsageItem);
