import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonAwsCostExplorerServiceOperationsApiSchema,
  type ReasonAwsCostExplorerServiceOperationsApi,
} from "./reason-aws-cost-explorer-service-operations-api.js";

export type AssociateResourceError = {
  /** The reason why the resource association failed. */
  message?: string;
  /** A static error code that's used to classify the type of failure. */
  reason?: ReasonAwsCostExplorerServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateResourceErrorSchema: Schema<AssociateResourceError> = s.object<AssociateResourceError>(
  {
    message: s.optional(s.string()),
    reason: s.optional(s.lazy(() => reasonAwsCostExplorerServiceOperationsApiSchema)),
    _keysMap: {
      message: "Message",
      reason: "Reason",
    },
  },
  { additionalProperties: s.json() },
);
