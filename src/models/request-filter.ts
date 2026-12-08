import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionFilterSchema, type ActionFilter } from "./action-filter.js";

export type RequestFilter = {
  /**
   * A list of action filters that define criteria for filtering results. Each filter specifies a
   * key, match option, and corresponding values to filter on.
   */
  actions?: ActionFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestFilterSchema: Schema<RequestFilter> = s.object<RequestFilter>(
  {
    actions: s.optional(s.array(s.lazy(() => actionFilterSchema))),
  },
  { additionalProperties: s.json() },
);
