import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invoicingBillingPeriodSchema, type InvoicingBillingPeriod } from "./invoicing-billing-period.js";
import { invoicingDateIntervalSchema, type InvoicingDateInterval } from "./invoicing-date-interval.js";
import { receiverRoleSchema, type ReceiverRole } from "./receiver-role.js";

export type InvoiceSummariesFilter = {
  timeInterval?: InvoicingDateInterval;
  billingPeriod?: InvoicingBillingPeriod;
  /** The name of the entity that issues the Amazon Web Services invoice. */
  invoicingEntity?: string;
  /**
   * The role of the invoice receiver to filter by. When ReceiverRole is specified: Data is
   * available starting 2025-06-01. Queries for periods before 2025-06-01 return a validation error.
   * TimeInterval supports a time interval of up to 5 years. Without ReceiverRole, TimeInterval is
   * limited to one month.
   */
  receiverRole?: ReceiverRole;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoiceSummariesFilterSchema: Schema<InvoiceSummariesFilter> = s.object<InvoiceSummariesFilter>(
  {
    timeInterval: s.optional(s.lazy(() => invoicingDateIntervalSchema)),
    billingPeriod: s.optional(s.lazy(() => invoicingBillingPeriodSchema)),
    invoicingEntity: s.optional(s.string()),
    receiverRole: s.optional(s.lazy(() => receiverRoleSchema)),
    _keysMap: {
      timeInterval: "TimeInterval",
      billingPeriod: "BillingPeriod",
      invoicingEntity: "InvoicingEntity",
      receiverRole: "ReceiverRole",
    },
  },
  { additionalProperties: s.json() },
);
