import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { platformDifferenceSchema, type PlatformDifference } from "./platform-difference.js";
import { resourceDetailsSchema, type ResourceDetails } from "./resource-details.js";
import { resourceUtilizationSchema, type ResourceUtilization } from "./resource-utilization.js";

export type TargetInstance = {
  /** The expected cost to operate this instance type on a monthly basis. */
  estimatedMonthlyCost?: string;
  /** The estimated savings that result from modification, on a monthly basis. */
  estimatedMonthlySavings?: string;
  /** The currency code that Amazon Web Services used to calculate the costs for this instance. */
  currencyCode?: string;
  /** Determines whether this recommendation is the defaulted Amazon Web Services recommendation. */
  defaultTargetInstance?: boolean;
  resourceDetails?: ResourceDetails;
  expectedResourceUtilization?: ResourceUtilization;
  /**
   * Explains the actions that you might need to take to successfully migrate your workloads from
   * the current instance type to the recommended instance type.
   */
  platformDifferences?: PlatformDifference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetInstanceSchema: Schema<TargetInstance> = s.object<TargetInstance>(
  {
    estimatedMonthlyCost: s.optional(s.string()),
    estimatedMonthlySavings: s.optional(s.string()),
    currencyCode: s.optional(s.string()),
    defaultTargetInstance: s.optional(s.boolean()),
    resourceDetails: s.optional(s.lazy(() => resourceDetailsSchema)),
    expectedResourceUtilization: s.optional(s.lazy(() => resourceUtilizationSchema)),
    platformDifferences: s.optional(s.array(s.lazy(() => platformDifferenceSchema))),
    _keysMap: {
      estimatedMonthlyCost: "EstimatedMonthlyCost",
      estimatedMonthlySavings: "EstimatedMonthlySavings",
      currencyCode: "CurrencyCode",
      defaultTargetInstance: "DefaultTargetInstance",
      resourceDetails: "ResourceDetails",
      expectedResourceUtilization: "ExpectedResourceUtilization",
      platformDifferences: "PlatformDifferences",
    },
  },
  { additionalProperties: s.json() },
);
