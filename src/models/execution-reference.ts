import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionStatusSchema, type ExecutionStatus } from "./execution-status.js";

export type ExecutionReference = {
  /** The ID for this specific execution. */
  executionId: string;
  executionStatus: ExecutionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionReferenceSchema: Schema<ExecutionReference> = s.object<ExecutionReference>(
  {
    executionId: s.string(),
    executionStatus: executionStatusSchema,
    _keysMap: {
      executionId: "ExecutionId",
      executionStatus: "ExecutionStatus",
    },
  },
  { additionalProperties: s.json() },
);
