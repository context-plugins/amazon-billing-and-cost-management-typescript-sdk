import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListBillEstimateInputCommitmentModificationsRequest = {
  /** The unique identifier of the bill estimate to list input commitment modifications for. */
  billEstimateId: string;
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillEstimateInputCommitmentModificationsRequestSchema: Schema<ListBillEstimateInputCommitmentModificationsRequest> =
  s.object<ListBillEstimateInputCommitmentModificationsRequest>(
    {
      billEstimateId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
