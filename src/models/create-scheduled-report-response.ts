import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateScheduledReportResponse = {
  /** The ARN of the newly created scheduled report. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createScheduledReportResponseSchema: Schema<CreateScheduledReportResponse> =
  s.object<CreateScheduledReportResponse>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
