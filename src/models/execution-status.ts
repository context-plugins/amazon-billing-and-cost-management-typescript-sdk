import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCodeAwsCostExplorerServiceOperationsApiSchema,
  type StatusCodeAwsCostExplorerServiceOperationsApi,
} from "./status-code-aws-cost-explorer-service-operations-api.js";
import {
  statusReasonAwsCostExplorerServiceOperationsApiSchema,
  type StatusReasonAwsCostExplorerServiceOperationsApi,
} from "./status-reason-aws-cost-explorer-service-operations-api.js";

export type ExecutionStatus = {
  /** The code for the status of the execution. */
  statusCode?: StatusCodeAwsCostExplorerServiceOperationsApi;
  /** The reason for the failed status. */
  statusReason?: StatusReasonAwsCostExplorerServiceOperationsApi;
  /** The time when the execution was created. */
  createdAt?: string;
  /** The time when the execution was completed. */
  completedAt?: string;
  /** The time when the execution was last updated. */
  lastUpdatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionStatusSchema: Schema<ExecutionStatus> = s.object<ExecutionStatus>(
  {
    statusCode: s.optional(s.lazy(() => statusCodeAwsCostExplorerServiceOperationsApiSchema)),
    statusReason: s.optional(s.lazy(() => statusReasonAwsCostExplorerServiceOperationsApiSchema)),
    createdAt: s.optional(s.string()),
    completedAt: s.optional(s.string()),
    lastUpdatedAt: s.optional(s.string()),
    _keysMap: {
      statusCode: "StatusCode",
      statusReason: "StatusReason",
      createdAt: "CreatedAt",
      completedAt: "CompletedAt",
      lastUpdatedAt: "LastUpdatedAt",
    },
  },
  { additionalProperties: s.json() },
);
