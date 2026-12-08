import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dimensionValuesWithAttributesSchema,
  type DimensionValuesWithAttributes,
} from "./dimension-values-with-attributes.js";
import { groupDefinitionSchema, type GroupDefinition } from "./group-definition.js";
import { resultByTimeSchema, type ResultByTime } from "./result-by-time.js";

export type GetCostAndUsageWithResourcesResponse = {
  /**
   * The token for the next set of retrievable results. Amazon Web Services provides the token when
   * the response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** The groups that are specified by the Filter or GroupBy parameters in the request. */
  groupDefinitions?: GroupDefinition[];
  /** The time period that's covered by the results in the response. */
  resultsByTime?: ResultByTime[];
  /**
   * The attributes that apply to a specific dimension value. For example, if the value is a linked
   * account, the attribute is that account name.
   */
  dimensionValueAttributes?: DimensionValuesWithAttributes[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCostAndUsageWithResourcesResponseSchema: Schema<GetCostAndUsageWithResourcesResponse> =
  s.object<GetCostAndUsageWithResourcesResponse>(
    {
      nextPageToken: s.optional(s.string()),
      groupDefinitions: s.optional(s.array(s.lazy(() => groupDefinitionSchema))),
      resultsByTime: s.optional(s.array(s.lazy(() => resultByTimeSchema))),
      dimensionValueAttributes: s.optional(s.array(s.lazy(() => dimensionValuesWithAttributesSchema))),
      _keysMap: {
        nextPageToken: "NextPageToken",
        groupDefinitions: "GroupDefinitions",
        resultsByTime: "ResultsByTime",
        dimensionValueAttributes: "DimensionValueAttributes",
      },
    },
    { additionalProperties: s.json() },
  );
