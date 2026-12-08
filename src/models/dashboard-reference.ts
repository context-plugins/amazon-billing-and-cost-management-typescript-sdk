import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DashboardReference = {
  /** The ARN of the referenced dashboard. */
  arn: string;
  /** The name of the referenced dashboard. */
  name: string;
  /** The description of the referenced dashboard. */
  description?: string;
  /** The dashboard type. @default "CUSTOM" */
  type?: "CUSTOM";
  /** The timestamp when the dashboard was created. */
  createdAt: Date;
  /** The timestamp when the dashboard was last modified. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashboardReferenceSchema: Schema<DashboardReference> = s.object<DashboardReference>(
  {
    arn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    type: s.defaulted(s.literal("CUSTOM"), "CUSTOM"),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
