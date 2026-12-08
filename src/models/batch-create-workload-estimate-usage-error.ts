import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeAwsCostExplorerServiceBillScenarioUsageModificationApiSchema,
  type ErrorCodeAwsCostExplorerServiceBillScenarioUsageModificationApi,
} from "./error-code-aws-cost-explorer-service-bill-scenario-usage-modification-api.js";

export type BatchCreateWorkloadEstimateUsageError = {
  /** The key of the entry that caused the error. */
  key?: string;
  /** The error code associated with the failed operation. */
  errorCode?: ErrorCodeAwsCostExplorerServiceBillScenarioUsageModificationApi;
  /** A descriptive message for the error that occurred. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateWorkloadEstimateUsageErrorSchema: Schema<BatchCreateWorkloadEstimateUsageError> =
  s.object<BatchCreateWorkloadEstimateUsageError>(
    {
      key: s.optional(s.string()),
      errorCode: s.optional(
        s.lazy(() => errorCodeAwsCostExplorerServiceBillScenarioUsageModificationApiSchema),
      ),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
