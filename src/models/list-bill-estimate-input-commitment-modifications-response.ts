import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billEstimateInputCommitmentModificationSummarySchema,
  type BillEstimateInputCommitmentModificationSummary,
} from "./bill-estimate-input-commitment-modification-summary.js";

export type ListBillEstimateInputCommitmentModificationsResponse = {
  /** The list of input commitment modifications associated with the bill estimate. */
  items?: BillEstimateInputCommitmentModificationSummary[];
  /** A token to retrieve the next page of results, if any. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillEstimateInputCommitmentModificationsResponseSchema: Schema<ListBillEstimateInputCommitmentModificationsResponse> =
  s.object<ListBillEstimateInputCommitmentModificationsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => billEstimateInputCommitmentModificationSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
