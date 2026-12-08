import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listUsageFilterAwsCostExplorerServiceOperationsApiSchema,
  type ListUsageFilterAwsCostExplorerServiceOperationsApi,
} from "./list-usage-filter-aws-cost-explorer-service-operations-api.js";

export type ListBillEstimateInputUsageModificationsRequest = {
  /** The unique identifier of the bill estimate to list input usage modifications for. */
  billEstimateId: string;
  /** Filters to apply to the list of input usage modifications. */
  filters?: ListUsageFilterAwsCostExplorerServiceOperationsApi[];
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillEstimateInputUsageModificationsRequestSchema: Schema<ListBillEstimateInputUsageModificationsRequest> =
  s.object<ListBillEstimateInputUsageModificationsRequest>(
    {
      billEstimateId: s.string(),
      filters: s.optional(s.array(s.lazy(() => listUsageFilterAwsCostExplorerServiceOperationsApiSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
