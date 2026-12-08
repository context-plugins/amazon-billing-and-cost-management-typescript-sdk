import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { graphDisplayConfigSchema, type GraphDisplayConfig } from "./graph-display-config.js";

/** Exactly one member is set. */
export type DisplayConfig = {
  /**
   * The configuration for graphical display of the widget data, including chart type and visual
   * options.
   */
  graph?: Record<string, GraphDisplayConfig>;
  table?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const displayConfigSchema: Schema<DisplayConfig> = s.object<DisplayConfig>(
  {
    graph: s.optional(
      s.record(
        s.string(),
        s.lazy(() => graphDisplayConfigSchema),
      ),
    ),
    table: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
