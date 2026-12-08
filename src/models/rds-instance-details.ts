import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RdsInstanceDetails = {
  /** The instance family of the recommended reservation. */
  family?: string;
  /** The type of instance that Amazon Web Services recommends. */
  instanceType?: string;
  /** The Amazon Web Services Region of the recommended reservation. */
  region?: string;
  /** The database engine that the recommended reservation supports. */
  databaseEngine?: string;
  /** The database edition that the recommended reservation supports. */
  databaseEdition?: string;
  /**
   * Determines whether the recommendation is for a reservation in a single Availability Zone or a
   * reservation with a backup in a second Availability Zone.
   */
  deploymentOption?: string;
  /** The license model that the recommended reservation supports. */
  licenseModel?: string;
  /** Determines whether the recommendation is for a current-generation instance. */
  currentGeneration?: boolean;
  /** Determines whether the recommended reservation is size flexible. */
  sizeFlexEligible?: boolean;
  /** Determines whether the recommendation is for a reservation for RDS Custom. */
  deploymentModel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsInstanceDetailsSchema: Schema<RdsInstanceDetails> = s.object<RdsInstanceDetails>(
  {
    family: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    region: s.optional(s.string()),
    databaseEngine: s.optional(s.string()),
    databaseEdition: s.optional(s.string()),
    deploymentOption: s.optional(s.string()),
    licenseModel: s.optional(s.string()),
    currentGeneration: s.optional(s.boolean()),
    sizeFlexEligible: s.optional(s.boolean()),
    deploymentModel: s.optional(s.string()),
    _keysMap: {
      family: "Family",
      instanceType: "InstanceType",
      region: "Region",
      databaseEngine: "DatabaseEngine",
      databaseEdition: "DatabaseEdition",
      deploymentOption: "DeploymentOption",
      licenseModel: "LicenseModel",
      currentGeneration: "CurrentGeneration",
      sizeFlexEligible: "SizeFlexEligible",
      deploymentModel: "DeploymentModel",
    },
  },
  { additionalProperties: s.json() },
);
