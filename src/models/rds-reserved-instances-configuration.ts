import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RdsReservedInstancesConfiguration = {
  /** The account scope for which you want recommendations. */
  accountScope?: string;
  /** The service for which you want recommendations. */
  service?: string;
  /** The reserved instances recommendation term in years. */
  term?: string;
  /** The payment option for the commitment. */
  paymentOption?: string;
  /** The Amazon Web Services Region of the commitment. */
  reservedInstancesRegion?: string;
  /** How much purchasing this instance costs you upfront. */
  upfrontCost?: string;
  /** How much purchasing this instance costs you on a monthly basis. */
  monthlyRecurringCost?: string;
  /** The number of normalized units that Amazon Web Services recommends that you purchase. */
  normalizedUnitsToPurchase?: string;
  /** The number of instances that Amazon Web Services recommends that you purchase. */
  numberOfInstancesToPurchase?: string;
  /** The instance family of the recommended reservation. */
  instanceFamily?: string;
  /** The type of instance that Amazon Web Services recommends. */
  instanceType?: string;
  /** Determines whether the recommendation is size flexible. */
  sizeFlexEligible?: boolean;
  /** Determines whether the recommendation is for a current generation instance. */
  currentGeneration?: string;
  /** The license model that the recommended reservation supports. */
  licenseModel?: string;
  /** The database edition that the recommended reservation supports. */
  databaseEdition?: string;
  /** The database engine that the recommended reservation supports. */
  databaseEngine?: string;
  /**
   * Determines whether the recommendation is for a reservation in a single Availability Zone or a
   * reservation with a backup in a second Availability Zone.
   */
  deploymentOption?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsReservedInstancesConfigurationSchema: Schema<RdsReservedInstancesConfiguration> =
  s.object<RdsReservedInstancesConfiguration>(
    {
      accountScope: s.optional(s.string()),
      service: s.optional(s.string()),
      term: s.optional(s.string()),
      paymentOption: s.optional(s.string()),
      reservedInstancesRegion: s.optional(s.string()),
      upfrontCost: s.optional(s.string()),
      monthlyRecurringCost: s.optional(s.string()),
      normalizedUnitsToPurchase: s.optional(s.string()),
      numberOfInstancesToPurchase: s.optional(s.string()),
      instanceFamily: s.optional(s.string()),
      instanceType: s.optional(s.string()),
      sizeFlexEligible: s.optional(s.boolean()),
      currentGeneration: s.optional(s.string()),
      licenseModel: s.optional(s.string()),
      databaseEdition: s.optional(s.string()),
      databaseEngine: s.optional(s.string()),
      deploymentOption: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
