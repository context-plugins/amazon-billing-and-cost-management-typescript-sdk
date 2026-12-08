import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the billing view resource. */
export const StatusAwsCostExplorerServiceBudgetsApi = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type StatusAwsCostExplorerServiceBudgetsApi =
  | (typeof StatusAwsCostExplorerServiceBudgetsApi)[keyof typeof StatusAwsCostExplorerServiceBudgetsApi]
  | (string & {});

export const statusAwsCostExplorerServiceBudgetsApiSchema: EnumSchema<StatusAwsCostExplorerServiceBudgetsApi> =
  s.enumOf<StatusAwsCostExplorerServiceBudgetsApi>(StatusAwsCostExplorerServiceBudgetsApi);
