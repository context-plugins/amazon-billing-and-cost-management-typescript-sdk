import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetExecutionRequest = {
  /** The Amazon Resource Name (ARN) of the Export object that generated this specific execution. */
  exportArn: string;
  /** The ID for this specific execution. */
  executionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getExecutionRequestSchema: Schema<GetExecutionRequest> = s.object<GetExecutionRequest>(
  {
    exportArn: s.string(),
    executionId: s.string(),
    _keysMap: {
      exportArn: "ExportArn",
      executionId: "ExecutionId",
    },
  },
  { additionalProperties: s.json() },
);
