import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { widgetSchema, type Widget } from "./widget.js";

export type GetDashboardResponse = {
  /** The ARN of the retrieved dashboard. */
  arn: string;
  /** The name of the retrieved dashboard. */
  name: string;
  /** The description of the retrieved dashboard. */
  description?: string;
  /** Indicates the dashboard type. @default "CUSTOM" */
  type?: "CUSTOM";
  /** An array of widget configurations that make up the dashboard. */
  widgets: Widget[];
  /** The timestamp when the dashboard was created. */
  createdAt: Date;
  /** The timestamp when the dashboard was last modified. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDashboardResponseSchema: Schema<GetDashboardResponse> = s.object<GetDashboardResponse>(
  {
    arn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    type: s.defaulted(s.literal("CUSTOM"), "CUSTOM"),
    widgets: s.array(s.lazy(() => widgetSchema)),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
