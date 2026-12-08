import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDashboardResponse = {
  /** The ARN of the dashboard that was deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDashboardResponseSchema: Schema<DeleteDashboardResponse> =
  s.object<DeleteDashboardResponse>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
