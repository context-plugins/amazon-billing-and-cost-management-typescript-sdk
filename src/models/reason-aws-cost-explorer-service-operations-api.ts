import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A static error code that's used to classify the type of failure. */
export const ReasonAwsCostExplorerServiceOperationsApi = {
  InvalidArn: "INVALID_ARN",
  ServiceLimitExceeded: "SERVICE_LIMIT_EXCEEDED",
  IllegalCustomlineitem: "ILLEGAL_CUSTOMLINEITEM",
  InternalServerException: "INTERNAL_SERVER_EXCEPTION",
  InvalidBillingPeriodRange: "INVALID_BILLING_PERIOD_RANGE",
} as const;
export type ReasonAwsCostExplorerServiceOperationsApi =
  | (typeof ReasonAwsCostExplorerServiceOperationsApi)[keyof typeof ReasonAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const reasonAwsCostExplorerServiceOperationsApiSchema: EnumSchema<ReasonAwsCostExplorerServiceOperationsApi> =
  s.enumOf<ReasonAwsCostExplorerServiceOperationsApi>(ReasonAwsCostExplorerServiceOperationsApi);
