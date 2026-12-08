import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeAwsCostExplorerServiceBillScenarioUsageModificationApiSchema,
  type ErrorCodeAwsCostExplorerServiceBillScenarioUsageModificationApi,
} from "./error-code-aws-cost-explorer-service-bill-scenario-usage-modification-api.js";

export type BatchCreateBillScenarioUsageModificationError = {
  /** The key of the entry that caused the error. */
  key?: string;
  /** A descriptive message for the error that occurred. */
  errorMessage?: string;
  /** The error code associated with the failed operation. */
  errorCode?: ErrorCodeAwsCostExplorerServiceBillScenarioUsageModificationApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateBillScenarioUsageModificationErrorSchema: Schema<BatchCreateBillScenarioUsageModificationError> =
  s.object<BatchCreateBillScenarioUsageModificationError>(
    {
      key: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      errorCode: s.optional(
        s.lazy(() => errorCodeAwsCostExplorerServiceBillScenarioUsageModificationApiSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
