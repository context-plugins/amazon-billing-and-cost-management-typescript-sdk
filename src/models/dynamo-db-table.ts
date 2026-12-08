import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceCostCalculationSchema, type ResourceCostCalculation } from "./resource-cost-calculation.js";

export type DynamoDbTable = {
  costCalculation?: ResourceCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamoDbTableSchema: Schema<DynamoDbTable> = s.object<DynamoDbTable>(
  {
    costCalculation: s.optional(s.lazy(() => resourceCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
