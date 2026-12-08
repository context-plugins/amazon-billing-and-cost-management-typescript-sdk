import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The string that represents the type of group. */
export const TypeAwsCostExplorerServiceCostAndUsageApi = {
  Dimension: "DIMENSION",
  Tag: "TAG",
  CostCategory: "COST_CATEGORY",
  ProductAttribute: "PRODUCT_ATTRIBUTE",
} as const;
export type TypeAwsCostExplorerServiceCostAndUsageApi =
  | (typeof TypeAwsCostExplorerServiceCostAndUsageApi)[keyof typeof TypeAwsCostExplorerServiceCostAndUsageApi]
  | (string & {});

export const typeAwsCostExplorerServiceCostAndUsageApiSchema: EnumSchema<TypeAwsCostExplorerServiceCostAndUsageApi> =
  s.enumOf<TypeAwsCostExplorerServiceCostAndUsageApi>(TypeAwsCostExplorerServiceCostAndUsageApi);
