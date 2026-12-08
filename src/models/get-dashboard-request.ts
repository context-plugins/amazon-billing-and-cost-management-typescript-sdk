import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDashboardRequest = {
  /** The ARN of the dashboard to retrieve. This is required to uniquely identify the dashboard. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDashboardRequestSchema: Schema<GetDashboardRequest> = s.object<GetDashboardRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
