import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How granular you want the data to be. You can enable data at hourly or daily granularity. */
export const GranularityAwsCostExplorerServiceOperationsApi = {
  Daily: "DAILY",
  Monthly: "MONTHLY",
  Hourly: "HOURLY",
} as const;
export type GranularityAwsCostExplorerServiceOperationsApi =
  | (typeof GranularityAwsCostExplorerServiceOperationsApi)[keyof typeof GranularityAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const granularityAwsCostExplorerServiceOperationsApiSchema: EnumSchema<GranularityAwsCostExplorerServiceOperationsApi> =
  s.enumOf<GranularityAwsCostExplorerServiceOperationsApi>(GranularityAwsCostExplorerServiceOperationsApi);
