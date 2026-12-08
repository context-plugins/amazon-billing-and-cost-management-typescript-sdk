import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExecuteScheduledReportRequest = {
  /** The ARN of the scheduled report to execute. */
  arn: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /**
   * When set to true, validates the scheduled report configuration without triggering an actual
   * execution.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeScheduledReportRequestSchema: Schema<ExecuteScheduledReportRequest> =
  s.object<ExecuteScheduledReportRequest>(
    {
      arn: s.string(),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
