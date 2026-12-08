import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The filter name. Currently the only supported value is PREFERENCE_KEY. */
export const NameAwsCostExplorerServiceOperationsApi = {
  PreferenceKey: "PREFERENCE_KEY",
} as const;
export type NameAwsCostExplorerServiceOperationsApi =
  | (typeof NameAwsCostExplorerServiceOperationsApi)[keyof typeof NameAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const nameAwsCostExplorerServiceOperationsApiSchema: EnumSchema<NameAwsCostExplorerServiceOperationsApi> =
  s.enumOf<NameAwsCostExplorerServiceOperationsApi>(NameAwsCostExplorerServiceOperationsApi);
