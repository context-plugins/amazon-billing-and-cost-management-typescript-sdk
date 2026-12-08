import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { widgetConfigSchema, type WidgetConfig } from "./widget-config.js";

export type Widget = {
  /** The unique identifier for the widget. */
  id?: string;
  /** The title of the widget. */
  title: string;
  /** A description of the widget's purpose or the data it displays. */
  description?: string;
  /** The width of the widget in column spans. The dashboard layout consists of a grid system. */
  width?: number;
  /** The height of the widget in row spans. The dashboard layout consists of a grid system. */
  height?: number;
  /**
   * Specifies the starting column position of the widget in the dashboard's grid layout. Used to
   * control widget placement.
   */
  horizontalOffset?: number;
  /**
   * An array of configurations that define the data queries and display settings for the widget.
   */
  configs: WidgetConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const widgetSchema: Schema<Widget> = s.object<Widget>(
  {
    id: s.optional(s.string()),
    title: s.string(),
    description: s.optional(s.string()),
    width: s.optional(s.int()),
    height: s.optional(s.int()),
    horizontalOffset: s.optional(s.int()),
    configs: s.array(s.lazy(() => widgetConfigSchema)),
  },
  { additionalProperties: s.json() },
);
