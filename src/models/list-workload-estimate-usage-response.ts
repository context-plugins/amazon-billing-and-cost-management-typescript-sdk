import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  workloadEstimateUsageItemSchema,
  type WorkloadEstimateUsageItem,
} from "./workload-estimate-usage-item.js";

export type ListWorkloadEstimateUsageResponse = {
  /** The list of usage items associated with the workload estimate. */
  items?: WorkloadEstimateUsageItem[];
  /** A token to retrieve the next page of results, if any. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkloadEstimateUsageResponseSchema: Schema<ListWorkloadEstimateUsageResponse> =
  s.object<ListWorkloadEstimateUsageResponse>(
    {
      items: s.optional(s.array(s.lazy(() => workloadEstimateUsageItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
