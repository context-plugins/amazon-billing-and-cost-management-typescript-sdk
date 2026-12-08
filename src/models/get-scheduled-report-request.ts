import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetScheduledReportRequest = {
  /** The ARN of the scheduled report to retrieve. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getScheduledReportRequestSchema: Schema<GetScheduledReportRequest> =
  s.object<GetScheduledReportRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
