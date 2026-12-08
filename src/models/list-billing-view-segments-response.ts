import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingViewSegmentsListElementSchema,
  type BillingViewSegmentsListElement,
} from "./billing-view-segments-list-element.js";

export type ListBillingViewSegmentsResponse = {
  /**
   * A list of billing view segments. Each segment covers a portion of the requested time period.
   * The response omits hidden segments, so the segments it returns might not cover the entire
   * requested time period.
   */
  items: BillingViewSegmentsListElement[];
  /** The pagination token that is used on subsequent calls to list billing view segments. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillingViewSegmentsResponseSchema: Schema<ListBillingViewSegmentsResponse> =
  s.object<ListBillingViewSegmentsResponse>(
    {
      items: s.array(s.lazy(() => billingViewSegmentsListElementSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
