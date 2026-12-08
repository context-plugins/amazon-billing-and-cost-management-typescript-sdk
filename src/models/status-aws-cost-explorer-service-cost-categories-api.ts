import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The process status for a specific cost category. */
export const StatusAwsCostExplorerServiceCostCategoriesApi = {
  Processing: "PROCESSING",
  Applied: "APPLIED",
} as const;
export type StatusAwsCostExplorerServiceCostCategoriesApi =
  | (typeof StatusAwsCostExplorerServiceCostCategoriesApi)[keyof typeof StatusAwsCostExplorerServiceCostCategoriesApi]
  | (string & {});

export const statusAwsCostExplorerServiceCostCategoriesApiSchema: EnumSchema<StatusAwsCostExplorerServiceCostCategoriesApi> =
  s.enumOf<StatusAwsCostExplorerServiceCostCategoriesApi>(StatusAwsCostExplorerServiceCostCategoriesApi);
