import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spendSchema, type Spend } from "./spend.js";

export type CalculatedSpend = {
  actualSpend: Spend;
  forecastedSpend?: Spend;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calculatedSpendSchema: Schema<CalculatedSpend> = s.object<CalculatedSpend>(
  {
    actualSpend: spendSchema,
    forecastedSpend: s.optional(s.lazy(() => spendSchema)),
    _keysMap: {
      actualSpend: "ActualSpend",
      forecastedSpend: "ForecastedSpend",
    },
  },
  { additionalProperties: s.json() },
);
