import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameSavingsPlanRatePropertySchema,
  type NameSavingsPlanRateProperty,
} from "./name-savings-plan-rate-property.js";

export type SavingsPlanRateProperty = {
  /** The property name. */
  name?: NameSavingsPlanRateProperty;
  /** The property value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlanRatePropertySchema: Schema<SavingsPlanRateProperty> =
  s.object<SavingsPlanRateProperty>(
    {
      name: s.optional(s.lazy(() => nameSavingsPlanRatePropertySchema)),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
