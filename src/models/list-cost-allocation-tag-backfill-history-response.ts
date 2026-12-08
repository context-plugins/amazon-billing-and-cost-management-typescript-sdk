import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  costAllocationTagBackfillRequestSchema,
  type CostAllocationTagBackfillRequest,
} from "./cost-allocation-tag-backfill-request.js";

export type ListCostAllocationTagBackfillHistoryResponse = {
  /** The list of historical cost allocation tag backfill requests. */
  backfillRequests?: CostAllocationTagBackfillRequest[];
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCostAllocationTagBackfillHistoryResponseSchema: Schema<ListCostAllocationTagBackfillHistoryResponse> =
  s.object<ListCostAllocationTagBackfillHistoryResponse>(
    {
      backfillRequests: s.optional(s.array(s.lazy(() => costAllocationTagBackfillRequestSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        backfillRequests: "BackfillRequests",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
