import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteScheduledReportResponse = {
  /** The ARN of the scheduled report that was deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteScheduledReportResponseSchema: Schema<DeleteScheduledReportResponse> =
  s.object<DeleteScheduledReportResponse>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
