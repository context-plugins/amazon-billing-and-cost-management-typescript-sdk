import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateScheduledReportResponse = {
  /** The ARN of the updated scheduled report. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateScheduledReportResponseSchema: Schema<UpdateScheduledReportResponse> =
  s.object<UpdateScheduledReportResponse>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
