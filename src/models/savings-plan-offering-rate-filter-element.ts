import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameSavingsPlanOfferingRateFilterElementSchema,
  type NameSavingsPlanOfferingRateFilterElement,
} from "./name-savings-plan-offering-rate-filter-element.js";

export type SavingsPlanOfferingRateFilterElement = {
  /** The filter name. */
  name?: NameSavingsPlanOfferingRateFilterElement;
  /** The filter values. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlanOfferingRateFilterElementSchema: Schema<SavingsPlanOfferingRateFilterElement> =
  s.object<SavingsPlanOfferingRateFilterElement>(
    {
      name: s.optional(s.lazy(() => nameSavingsPlanOfferingRateFilterElementSchema)),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
