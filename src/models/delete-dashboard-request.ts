import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDashboardRequest = {
  /** The ARN of the dashboard to be deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDashboardRequestSchema: Schema<DeleteDashboardRequest> = s.object<DeleteDashboardRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
