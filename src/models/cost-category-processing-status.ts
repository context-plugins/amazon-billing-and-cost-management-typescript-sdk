import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentSchema, type Component } from "./component.js";
import {
  statusAwsCostExplorerServiceCostCategoriesApiSchema,
  type StatusAwsCostExplorerServiceCostCategoriesApi,
} from "./status-aws-cost-explorer-service-cost-categories-api.js";

export type CostCategoryProcessingStatus = {
  /** The Cost Management product name of the applied status. */
  component?: Component;
  /** The process status for a specific cost category. */
  status?: StatusAwsCostExplorerServiceCostCategoriesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costCategoryProcessingStatusSchema: Schema<CostCategoryProcessingStatus> =
  s.object<CostCategoryProcessingStatus>(
    {
      component: s.optional(s.lazy(() => componentSchema)),
      status: s.optional(s.lazy(() => statusAwsCostExplorerServiceCostCategoriesApiSchema)),
      _keysMap: {
        component: "Component",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
