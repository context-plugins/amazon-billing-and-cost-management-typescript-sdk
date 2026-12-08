import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The category to filter on. Valid values are FEATURE for feature type, SEVERITY for severity
 * level, and TYPE for recommendation type.
 */
export const KeyAwsCostExplorerServiceOperationsApi = {
  Feature: "FEATURE",
  Severity: "SEVERITY",
  Type: "TYPE",
} as const;
export type KeyAwsCostExplorerServiceOperationsApi =
  | (typeof KeyAwsCostExplorerServiceOperationsApi)[keyof typeof KeyAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const keyAwsCostExplorerServiceOperationsApiSchema: EnumSchema<KeyAwsCostExplorerServiceOperationsApi> =
  s.enumOf<KeyAwsCostExplorerServiceOperationsApi>(KeyAwsCostExplorerServiceOperationsApi);
