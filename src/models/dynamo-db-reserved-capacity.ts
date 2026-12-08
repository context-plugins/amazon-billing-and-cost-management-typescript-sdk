import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dynamoDbReservedCapacityConfigurationSchema,
  type DynamoDbReservedCapacityConfiguration,
} from "./dynamo-db-reserved-capacity-configuration.js";
import {
  reservedInstancesCostCalculationSchema,
  type ReservedInstancesCostCalculation,
} from "./reserved-instances-cost-calculation.js";

export type DynamoDbReservedCapacity = {
  configuration?: DynamoDbReservedCapacityConfiguration;
  costCalculation?: ReservedInstancesCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamoDbReservedCapacitySchema: Schema<DynamoDbReservedCapacity> =
  s.object<DynamoDbReservedCapacity>(
    {
      configuration: s.optional(s.lazy(() => dynamoDbReservedCapacityConfigurationSchema)),
      costCalculation: s.optional(s.lazy(() => reservedInstancesCostCalculationSchema)),
    },
    { additionalProperties: s.json() },
  );
