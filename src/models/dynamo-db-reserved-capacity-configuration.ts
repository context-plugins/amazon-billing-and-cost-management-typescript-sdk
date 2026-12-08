import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DynamoDbReservedCapacityConfiguration = {
  /** The account scope for which you want recommendations. */
  accountScope?: string;
  /** The service for which you want recommendations. */
  service?: string;
  /** The reserved capacity recommendation term in years. */
  term?: string;
  /** The payment option for the commitment. */
  paymentOption?: string;
  /** The Amazon Web Services Region of the commitment. */
  reservedInstancesRegion?: string;
  /** How much purchasing this reserved capacity costs you upfront. */
  upfrontCost?: string;
  /** How much purchasing this reserved capacity costs you on a monthly basis. */
  monthlyRecurringCost?: string;
  /**
   * The number of reserved capacity units that Amazon Web Services recommends that you purchase.
   */
  numberOfCapacityUnitsToPurchase?: string;
  /** The capacity unit of the recommended reservation. */
  capacityUnits?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamoDbReservedCapacityConfigurationSchema: Schema<DynamoDbReservedCapacityConfiguration> =
  s.object<DynamoDbReservedCapacityConfiguration>(
    {
      accountScope: s.optional(s.string()),
      service: s.optional(s.string()),
      term: s.optional(s.string()),
      paymentOption: s.optional(s.string()),
      reservedInstancesRegion: s.optional(s.string()),
      upfrontCost: s.optional(s.string()),
      monthlyRecurringCost: s.optional(s.string()),
      numberOfCapacityUnitsToPurchase: s.optional(s.string()),
      capacityUnits: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
