import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workloadEstimateSummarySchema, type WorkloadEstimateSummary } from "./workload-estimate-summary.js";

export type ListWorkloadEstimatesResponse = {
  /** The list of workload estimates for the account. */
  items?: WorkloadEstimateSummary[];
  /** A token to retrieve the next page of results, if any. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkloadEstimatesResponseSchema: Schema<ListWorkloadEstimatesResponse> =
  s.object<ListWorkloadEstimatesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => workloadEstimateSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
