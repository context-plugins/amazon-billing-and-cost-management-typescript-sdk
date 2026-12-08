import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lambdaFunctionConfigurationSchema,
  type LambdaFunctionConfiguration,
} from "./lambda-function-configuration.js";
import { resourceCostCalculationSchema, type ResourceCostCalculation } from "./resource-cost-calculation.js";

export type LambdaFunction = {
  configuration?: LambdaFunctionConfiguration;
  costCalculation?: ResourceCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionSchema: Schema<LambdaFunction> = s.object<LambdaFunction>(
  {
    configuration: s.optional(s.lazy(() => lambdaFunctionConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => resourceCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
