import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of grouping to apply. */
export const TypeAwsCostExplorerServiceDashboardApi = {
  Dimension: "DIMENSION",
  Tag: "TAG",
  CostCategory: "COST_CATEGORY",
} as const;
export type TypeAwsCostExplorerServiceDashboardApi =
  | (typeof TypeAwsCostExplorerServiceDashboardApi)[keyof typeof TypeAwsCostExplorerServiceDashboardApi]
  | (string & {});

export const typeAwsCostExplorerServiceDashboardApiSchema: EnumSchema<TypeAwsCostExplorerServiceDashboardApi> =
  s.enumOf<TypeAwsCostExplorerServiceDashboardApi>(TypeAwsCostExplorerServiceDashboardApi);
