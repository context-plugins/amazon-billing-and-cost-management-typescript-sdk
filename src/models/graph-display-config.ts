import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { visualTypeSchema, type VisualType } from "./visual-type.js";

export type GraphDisplayConfig = {
  /** The type of visualization to use for the data. */
  visualType: VisualType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphDisplayConfigSchema: Schema<GraphDisplayConfig> = s.object<GraphDisplayConfig>(
  {
    visualType: visualTypeSchema,
  },
  { additionalProperties: s.json() },
);
