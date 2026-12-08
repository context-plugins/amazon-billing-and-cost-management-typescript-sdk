import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavingsPlanOfferingRateProperty = {
  /** The property name. */
  name?: string;
  /** The property value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlanOfferingRatePropertySchema: Schema<SavingsPlanOfferingRateProperty> =
  s.object<SavingsPlanOfferingRateProperty>(
    {
      name: s.optional(s.string()),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
