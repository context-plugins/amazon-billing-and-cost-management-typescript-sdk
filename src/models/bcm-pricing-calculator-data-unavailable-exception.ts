import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmPricingCalculatorDataUnavailableException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmPricingCalculatorDataUnavailableExceptionSchema: Schema<BcmPricingCalculatorDataUnavailableException> =
  s.object<BcmPricingCalculatorDataUnavailableException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
