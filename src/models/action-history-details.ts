import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAwsCostExplorerServiceOperationsApiSchema,
  type ActionAwsCostExplorerServiceOperationsApi,
} from "./action-aws-cost-explorer-service-operations-api.js";

export type ActionHistoryDetails = {
  message: string;
  action: ActionAwsCostExplorerServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionHistoryDetailsSchema: Schema<ActionHistoryDetails> = s.object<ActionHistoryDetails>(
  {
    message: s.string(),
    action: actionAwsCostExplorerServiceOperationsApiSchema,
    _keysMap: {
      message: "Message",
      action: "Action",
    },
  },
  { additionalProperties: s.json() },
);
