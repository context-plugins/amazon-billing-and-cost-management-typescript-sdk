import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameSavingsPlanOfferingFilterElementSchema,
  type NameSavingsPlanOfferingFilterElement,
} from "./name-savings-plan-offering-filter-element.js";

export type SavingsPlanOfferingFilterElement = {
  /** The filter name. */
  name?: NameSavingsPlanOfferingFilterElement;
  /** The filter values. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlanOfferingFilterElementSchema: Schema<SavingsPlanOfferingFilterElement> =
  s.object<SavingsPlanOfferingFilterElement>(
    {
      name: s.optional(s.lazy(() => nameSavingsPlanOfferingFilterElementSchema)),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
