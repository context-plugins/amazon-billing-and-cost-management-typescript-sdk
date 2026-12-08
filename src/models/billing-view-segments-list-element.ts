import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingViewSegmentTimeRangeSchema,
  type BillingViewSegmentTimeRange,
} from "./billing-view-segment-time-range.js";
import { domainSchema, type Domain } from "./domain.js";

export type BillingViewSegmentsListElement = {
  /**
   * The billing domain for this segment. The following values are valid: PRO_FORMA - Data shaped by
   * Billing Conductor that doesn't reflect the final charges owed to Amazon Web Services. BILLABLE
   * - Data that represents the final charges owed to Amazon Web Services.
   */
  domain?: Domain;
  timeRange?: BillingViewSegmentTimeRange;
  /**
   * The billing transfer account ID. The response includes this field only when the caller is a
   * billing transfer source account. The response omits this field for billing group billing views.
   */
  billingTransferAccountId?: string;
  /**
   * The management account ID of the organization. The response includes this field for
   * organization member accounts.
   */
  managementAccountId?: string;
  /**
   * The billing group primary account ID. The response includes this field for billing group
   * members. Compare this value to your own account ID to determine whether you are the primary
   * account.
   */
  billingGroupPrimaryAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingViewSegmentsListElementSchema: Schema<BillingViewSegmentsListElement> =
  s.object<BillingViewSegmentsListElement>(
    {
      domain: s.optional(s.lazy(() => domainSchema)),
      timeRange: s.optional(s.lazy(() => billingViewSegmentTimeRangeSchema)),
      billingTransferAccountId: s.optional(s.string()),
      managementAccountId: s.optional(s.string()),
      billingGroupPrimaryAccountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
