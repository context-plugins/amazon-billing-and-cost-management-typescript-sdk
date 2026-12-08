import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reservation purchase option that you want recommendations for. */
export const PaymentOptionAwsCostExplorerServiceRecommendationsApi = {
  NoUpfront: "NO_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
  AllUpfront: "ALL_UPFRONT",
  LightUtilization: "LIGHT_UTILIZATION",
  MediumUtilization: "MEDIUM_UTILIZATION",
  HeavyUtilization: "HEAVY_UTILIZATION",
} as const;
export type PaymentOptionAwsCostExplorerServiceRecommendationsApi =
  | (typeof PaymentOptionAwsCostExplorerServiceRecommendationsApi)[keyof typeof PaymentOptionAwsCostExplorerServiceRecommendationsApi]
  | (string & {});

export const paymentOptionAwsCostExplorerServiceRecommendationsApiSchema: EnumSchema<PaymentOptionAwsCostExplorerServiceRecommendationsApi> =
  s.enumOf<PaymentOptionAwsCostExplorerServiceRecommendationsApi>(
    PaymentOptionAwsCostExplorerServiceRecommendationsApi,
  );
