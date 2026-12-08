import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingViewListElementSchema, type BillingViewListElement } from "./billing-view-list-element.js";

export type ListBillingViewsResponse = {
  /** A list of BillingViewListElement retrieved. */
  billingViews: BillingViewListElement[];
  /** The pagination token to use on subsequent calls to list billing views. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillingViewsResponseSchema: Schema<ListBillingViewsResponse> =
  s.object<ListBillingViewsResponse>(
    {
      billingViews: s.array(s.lazy(() => billingViewListElementSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
