import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billEstimateSummarySchema, type BillEstimateSummary } from "./bill-estimate-summary.js";

export type ListBillEstimatesResponse = {
  /** The list of bill estimates for the account. */
  items?: BillEstimateSummary[];
  /** A token to retrieve the next page of results, if any. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillEstimatesResponseSchema: Schema<ListBillEstimatesResponse> =
  s.object<ListBillEstimatesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => billEstimateSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
