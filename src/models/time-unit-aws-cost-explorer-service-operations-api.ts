import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TimeUnitAwsCostExplorerServiceOperationsApi = {
  Daily: "DAILY",
  Monthly: "MONTHLY",
  Quarterly: "QUARTERLY",
  Annually: "ANNUALLY",
  Custom: "CUSTOM",
} as const;
export type TimeUnitAwsCostExplorerServiceOperationsApi =
  | (typeof TimeUnitAwsCostExplorerServiceOperationsApi)[keyof typeof TimeUnitAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const timeUnitAwsCostExplorerServiceOperationsApiSchema: EnumSchema<TimeUnitAwsCostExplorerServiceOperationsApi> =
  s.enumOf<TimeUnitAwsCostExplorerServiceOperationsApi>(TimeUnitAwsCostExplorerServiceOperationsApi);
