import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameSavingsPlanOfferingPropertySchema,
  type NameSavingsPlanOfferingProperty,
} from "./name-savings-plan-offering-property.js";

export type SavingsPlanOfferingProperty = {
  /** The property name. */
  name?: NameSavingsPlanOfferingProperty;
  /** The property value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlanOfferingPropertySchema: Schema<SavingsPlanOfferingProperty> =
  s.object<SavingsPlanOfferingProperty>(
    {
      name: s.optional(s.lazy(() => nameSavingsPlanOfferingPropertySchema)),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
