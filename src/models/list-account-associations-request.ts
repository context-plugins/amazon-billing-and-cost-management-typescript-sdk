import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listAccountAssociationsFilterSchema,
  type ListAccountAssociationsFilter,
} from "./list-account-associations-filter.js";

export type ListAccountAssociationsRequest = {
  /** The preferred billing period to get account associations. */
  billingPeriod?: string;
  filters?: ListAccountAssociationsFilter;
  /** The pagination token that's used on subsequent calls to retrieve accounts. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountAssociationsRequestSchema: Schema<ListAccountAssociationsRequest> =
  s.object<ListAccountAssociationsRequest>(
    {
      billingPeriod: s.optional(s.string()),
      filters: s.optional(s.lazy(() => listAccountAssociationsFilterSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        billingPeriod: "BillingPeriod",
        filters: "Filters",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
