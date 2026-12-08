import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the schedule. ENABLED means the scheduled report runs according to its schedule
 * expression. DISABLED means the scheduled report is paused and will not run until re-enabled.
 */
export const StateAwsCostExplorerServiceScheduledReportApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateAwsCostExplorerServiceScheduledReportApi =
  | (typeof StateAwsCostExplorerServiceScheduledReportApi)[keyof typeof StateAwsCostExplorerServiceScheduledReportApi]
  | (string & {});

export const stateAwsCostExplorerServiceScheduledReportApiSchema: EnumSchema<StateAwsCostExplorerServiceScheduledReportApi> =
  s.enumOf<StateAwsCostExplorerServiceScheduledReportApi>(StateAwsCostExplorerServiceScheduledReportApi);
