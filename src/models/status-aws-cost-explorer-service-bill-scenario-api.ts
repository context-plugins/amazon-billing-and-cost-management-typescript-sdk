import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the bill scenario. */
export const StatusAwsCostExplorerServiceBillScenarioApi = {
  Ready: "READY",
  Locked: "LOCKED",
  Failed: "FAILED",
  Stale: "STALE",
} as const;
export type StatusAwsCostExplorerServiceBillScenarioApi =
  | (typeof StatusAwsCostExplorerServiceBillScenarioApi)[keyof typeof StatusAwsCostExplorerServiceBillScenarioApi]
  | (string & {});

export const statusAwsCostExplorerServiceBillScenarioApiSchema: EnumSchema<StatusAwsCostExplorerServiceBillScenarioApi> =
  s.enumOf<StatusAwsCostExplorerServiceBillScenarioApi>(StatusAwsCostExplorerServiceBillScenarioApi);
