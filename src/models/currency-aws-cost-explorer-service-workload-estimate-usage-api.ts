import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The currency of the estimated cost. */
export const CurrencyAwsCostExplorerServiceWorkloadEstimateUsageApi = {
  Usd: "USD",
} as const;
export type CurrencyAwsCostExplorerServiceWorkloadEstimateUsageApi =
  | (typeof CurrencyAwsCostExplorerServiceWorkloadEstimateUsageApi)[keyof typeof CurrencyAwsCostExplorerServiceWorkloadEstimateUsageApi]
  | (string & {});

export const currencyAwsCostExplorerServiceWorkloadEstimateUsageApiSchema: EnumSchema<CurrencyAwsCostExplorerServiceWorkloadEstimateUsageApi> =
  s.enumOf<CurrencyAwsCostExplorerServiceWorkloadEstimateUsageApi>(
    CurrencyAwsCostExplorerServiceWorkloadEstimateUsageApi,
  );
