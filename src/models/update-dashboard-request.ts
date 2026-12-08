import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { widgetSchema, type Widget } from "./widget.js";

export type UpdateDashboardRequest = {
  /** The ARN of the dashboard to update. */
  arn: string;
  /** The new name for the dashboard. */
  name: string;
  /** The new description for the dashboard. */
  description?: string;
  /**
   * The updated array of widget configurations for the dashboard. Replaces all existing widgets.
   */
  widgets?: Widget[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDashboardRequestSchema: Schema<UpdateDashboardRequest> = s.object<UpdateDashboardRequest>(
  {
    arn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    widgets: s.optional(s.array(s.lazy(() => widgetSchema))),
  },
  { additionalProperties: s.json() },
);
