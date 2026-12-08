import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets the Amazon Web Services cost granularity to MONTHLY, DAILY, or HOURLY. If Granularity isn't
 * set, the response object doesn't include the Granularity, MONTHLY, DAILY, or HOURLY.
 */
export const GranularityGetCostAndUsageWithResourcesRequest = {
  Daily: "DAILY",
  Monthly: "MONTHLY",
  Hourly: "HOURLY",
} as const;
export type GranularityGetCostAndUsageWithResourcesRequest =
  | (typeof GranularityGetCostAndUsageWithResourcesRequest)[keyof typeof GranularityGetCostAndUsageWithResourcesRequest]
  | (string & {});

export const granularityGetCostAndUsageWithResourcesRequestSchema: EnumSchema<GranularityGetCostAndUsageWithResourcesRequest> =
  s.enumOf<GranularityGetCostAndUsageWithResourcesRequest>(GranularityGetCostAndUsageWithResourcesRequest);
