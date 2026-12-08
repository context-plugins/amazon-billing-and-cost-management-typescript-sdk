import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsCostExplorerServiceCostAndUsageApiSchema,
  type TypeAwsCostExplorerServiceCostAndUsageApi,
} from "./type-aws-cost-explorer-service-cost-and-usage-api.js";

export type GroupDefinition = {
  /** The string that represents the type of group. */
  type?: TypeAwsCostExplorerServiceCostAndUsageApi;
  /** The string that represents a key for a specified group. */
  key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupDefinitionSchema: Schema<GroupDefinition> = s.object<GroupDefinition>(
  {
    type: s.optional(s.lazy(() => typeAwsCostExplorerServiceCostAndUsageApiSchema)),
    key: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      key: "Key",
    },
  },
  { additionalProperties: s.json() },
);
