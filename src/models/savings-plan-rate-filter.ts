import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameSavingsPlanRateFilterSchema,
  type NameSavingsPlanRateFilter,
} from "./name-savings-plan-rate-filter.js";

export type SavingsPlanRateFilter = {
  /** The filter name. */
  name?: NameSavingsPlanRateFilter;
  /** The filter values. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlanRateFilterSchema: Schema<SavingsPlanRateFilter> = s.object<SavingsPlanRateFilter>(
  {
    name: s.optional(s.lazy(() => nameSavingsPlanRateFilterSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
