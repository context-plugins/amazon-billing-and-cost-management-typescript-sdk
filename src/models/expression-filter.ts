import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExpressionFilter = {
  /** The key or attribute to filter on. */
  key?: string;
  /** The match options for the filter (e.g., equals, contains). */
  matchOptions?: string[];
  /** The values to match against. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressionFilterSchema: Schema<ExpressionFilter> = s.object<ExpressionFilter>(
  {
    key: s.optional(s.string()),
    matchOptions: s.optional(s.array(s.string())),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
