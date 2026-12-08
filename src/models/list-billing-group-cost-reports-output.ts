import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingGroupCostReportElementSchema,
  type BillingGroupCostReportElement,
} from "./billing-group-cost-report-element.js";

export type ListBillingGroupCostReportsOutput = {
  /** A list of BillingGroupCostReportElement retrieved. */
  billingGroupCostReports?: BillingGroupCostReportElement[];
  /** The pagination token that's used on subsequent calls to get reports. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillingGroupCostReportsOutputSchema: Schema<ListBillingGroupCostReportsOutput> =
  s.object<ListBillingGroupCostReportsOutput>(
    {
      billingGroupCostReports: s.optional(s.array(s.lazy(() => billingGroupCostReportElementSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        billingGroupCostReports: "BillingGroupCostReports",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
