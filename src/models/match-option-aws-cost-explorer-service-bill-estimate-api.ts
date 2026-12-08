import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The match option for the filter (e.g., equals, contains). */
export const MatchOptionAwsCostExplorerServiceBillEstimateApi = {
  Equals: "EQUALS",
  StartsWith: "STARTS_WITH",
  Contains: "CONTAINS",
} as const;
export type MatchOptionAwsCostExplorerServiceBillEstimateApi =
  | (typeof MatchOptionAwsCostExplorerServiceBillEstimateApi)[keyof typeof MatchOptionAwsCostExplorerServiceBillEstimateApi]
  | (string & {});

export const matchOptionAwsCostExplorerServiceBillEstimateApiSchema: EnumSchema<MatchOptionAwsCostExplorerServiceBillEstimateApi> =
  s.enumOf<MatchOptionAwsCostExplorerServiceBillEstimateApi>(
    MatchOptionAwsCostExplorerServiceBillEstimateApi,
  );
