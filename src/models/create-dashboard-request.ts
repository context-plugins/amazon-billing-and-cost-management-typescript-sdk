import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bcmDashboardsResourceTagSchema,
  type BcmDashboardsResourceTag,
} from "./bcm-dashboards-resource-tag.js";
import { widgetSchema, type Widget } from "./widget.js";

export type CreateDashboardRequest = {
  /** The name of the dashboard. The name must be unique within your account. */
  name: string;
  /** A description of the dashboard's purpose or contents. */
  description?: string;
  /**
   * An array of widget configurations that define the visualizations to be displayed in the
   * dashboard. Each dashboard can contain up to 20 widgets.
   */
  widgets: Widget[];
  /** The tags to apply to the dashboard resource for organization and management. */
  resourceTags?: BcmDashboardsResourceTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDashboardRequestSchema: Schema<CreateDashboardRequest> = s.object<CreateDashboardRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    widgets: s.array(s.lazy(() => widgetSchema)),
    resourceTags: s.optional(s.array(s.lazy(() => bcmDashboardsResourceTagSchema))),
  },
  { additionalProperties: s.json() },
);
