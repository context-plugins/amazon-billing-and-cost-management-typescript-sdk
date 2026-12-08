import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDashboardResponse = {
  /** The ARN of the updated dashboard. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDashboardResponseSchema: Schema<UpdateDashboardResponse> =
  s.object<UpdateDashboardResponse>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
