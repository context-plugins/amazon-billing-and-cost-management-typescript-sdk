import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSavingsPlanFilterSchema, type NameSavingsPlanFilter } from "./name-savings-plan-filter.js";

export type SavingsPlanFilter = {
  /** The filter name. */
  name?: NameSavingsPlanFilter;
  /** The filter value. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlanFilterSchema: Schema<SavingsPlanFilter> = s.object<SavingsPlanFilter>(
  {
    name: s.optional(s.lazy(() => nameSavingsPlanFilterSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
