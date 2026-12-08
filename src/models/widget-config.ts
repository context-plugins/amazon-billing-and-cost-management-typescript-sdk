import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayConfigSchema, type DisplayConfig } from "./display-config.js";
import { queryParametersSchema, type QueryParameters } from "./query-parameters.js";

export type WidgetConfig = {
  /** Exactly one member is set. */
  queryParameters: QueryParameters;
  /** Exactly one member is set. */
  displayConfig: DisplayConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const widgetConfigSchema: Schema<WidgetConfig> = s.object<WidgetConfig>(
  {
    queryParameters: queryParametersSchema,
    displayConfig: displayConfigSchema,
  },
  { additionalProperties: s.json() },
);
