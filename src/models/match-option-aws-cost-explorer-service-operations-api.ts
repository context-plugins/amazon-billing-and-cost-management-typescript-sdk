import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how to apply the filter. Use EQUALS to include matching results or NOT_EQUALS to
 * exclude matching results.
 */
export const MatchOptionAwsCostExplorerServiceOperationsApi = {
  Equals: "EQUALS",
  NotEquals: "NOT_EQUALS",
} as const;
export type MatchOptionAwsCostExplorerServiceOperationsApi =
  | (typeof MatchOptionAwsCostExplorerServiceOperationsApi)[keyof typeof MatchOptionAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const matchOptionAwsCostExplorerServiceOperationsApiSchema: EnumSchema<MatchOptionAwsCostExplorerServiceOperationsApi> =
  s.enumOf<MatchOptionAwsCostExplorerServiceOperationsApi>(MatchOptionAwsCostExplorerServiceOperationsApi);
