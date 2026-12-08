import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteScheduledReportRequest = {
  /** The ARN of the scheduled report to delete. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteScheduledReportRequestSchema: Schema<DeleteScheduledReportRequest> =
  s.object<DeleteScheduledReportRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
