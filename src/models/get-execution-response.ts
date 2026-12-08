import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionStatusSchema, type ExecutionStatus } from "./execution-status.js";
import { exportSchema, type Export } from "./export.js";

export type GetExecutionResponse = {
  /** The ID for this specific execution. */
  executionId?: string;
  export?: Export;
  executionStatus?: ExecutionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getExecutionResponseSchema: Schema<GetExecutionResponse> = s.object<GetExecutionResponse>(
  {
    executionId: s.optional(s.string()),
    export: s.optional(s.lazy(() => exportSchema)),
    executionStatus: s.optional(s.lazy(() => executionStatusSchema)),
    _keysMap: {
      executionId: "ExecutionId",
      export: "Export",
      executionStatus: "ExecutionStatus",
    },
  },
  { additionalProperties: s.json() },
);
