import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  businessSupportSubscriptionContractSchema,
  type BusinessSupportSubscriptionContract,
} from "./business-support-subscription-contract.js";

export type ListBusinessSupportSubscriptionHistoryResponse = {
  /** The list of Business Support subscription contracts. */
  subscriptionContracts: BusinessSupportSubscriptionContract[];
  /** The pagination token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBusinessSupportSubscriptionHistoryResponseSchema: Schema<ListBusinessSupportSubscriptionHistoryResponse> =
  s.object<ListBusinessSupportSubscriptionHistoryResponse>(
    {
      subscriptionContracts: s.array(s.lazy(() => businessSupportSubscriptionContractSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
