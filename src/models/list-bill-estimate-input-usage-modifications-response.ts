import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billEstimateInputUsageModificationSummarySchema,
  type BillEstimateInputUsageModificationSummary,
} from "./bill-estimate-input-usage-modification-summary.js";

export type ListBillEstimateInputUsageModificationsResponse = {
  /** The list of input usage modifications associated with the bill estimate. */
  items?: BillEstimateInputUsageModificationSummary[];
  /** A token to retrieve the next page of results, if any. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillEstimateInputUsageModificationsResponseSchema: Schema<ListBillEstimateInputUsageModificationsResponse> =
  s.object<ListBillEstimateInputUsageModificationsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => billEstimateInputUsageModificationSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
