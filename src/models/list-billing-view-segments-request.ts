import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingViewSegmentTimeRangeSchema,
  type BillingViewSegmentTimeRange,
} from "./billing-view-segment-time-range.js";

export type ListBillingViewSegmentsRequest = {
  timeRange?: BillingViewSegmentTimeRange;
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies the billing view to query. If you don't
   * provide an ARN, the caller's PRIMARY billing view is used. The ARN must reference a primary
   * billing view. Custom billing views aren't supported.
   */
  arn?: string;
  /**
   * The number of entries a paginated response contains. Valid values range from 1 to 100. The
   * default is 100.
   */
  maxResults?: number;
  /** The pagination token that is used on subsequent calls to list billing view segments. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillingViewSegmentsRequestSchema: Schema<ListBillingViewSegmentsRequest> =
  s.object<ListBillingViewSegmentsRequest>(
    {
      timeRange: s.optional(s.lazy(() => billingViewSegmentTimeRangeSchema)),
      arn: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
