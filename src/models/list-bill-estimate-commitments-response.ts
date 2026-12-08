import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billEstimateCommitmentSummarySchema,
  type BillEstimateCommitmentSummary,
} from "./bill-estimate-commitment-summary.js";

export type ListBillEstimateCommitmentsResponse = {
  /** The list of commitments associated with the bill estimate. */
  items?: BillEstimateCommitmentSummary[];
  /** A token to retrieve the next page of results, if any. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillEstimateCommitmentsResponseSchema: Schema<ListBillEstimateCommitmentsResponse> =
  s.object<ListBillEstimateCommitmentsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => billEstimateCommitmentSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
