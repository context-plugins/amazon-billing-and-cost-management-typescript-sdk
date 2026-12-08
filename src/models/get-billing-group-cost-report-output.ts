import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingGroupCostReportResultElementSchema,
  type BillingGroupCostReportResultElement,
} from "./billing-group-cost-report-result-element.js";

export type GetBillingGroupCostReportOutput = {
  /** The list of margin summary reports. */
  billingGroupCostReportResults?: BillingGroupCostReportResultElement[];
  /** The pagination token used on subsequent calls to get reports. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBillingGroupCostReportOutputSchema: Schema<GetBillingGroupCostReportOutput> =
  s.object<GetBillingGroupCostReportOutput>(
    {
      billingGroupCostReportResults: s.optional(
        s.array(s.lazy(() => billingGroupCostReportResultElementSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        billingGroupCostReportResults: "BillingGroupCostReportResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
