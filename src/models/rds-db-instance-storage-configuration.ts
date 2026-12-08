import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RdsDbInstanceStorageConfiguration = {
  /** The storage type to associate with the DB instance. */
  storageType?: string;
  /** The new amount of storage in GB to allocate for the DB instance. */
  allocatedStorageInGb?: number;
  /**
   * The amount of Provisioned IOPS (input/output operations per second) to be initially allocated
   * for the DB instance.
   */
  iops?: number;
  /** The storage throughput for the DB instance. */
  storageThroughput?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsDbInstanceStorageConfigurationSchema: Schema<RdsDbInstanceStorageConfiguration> =
  s.object<RdsDbInstanceStorageConfiguration>(
    {
      storageType: s.optional(s.string()),
      allocatedStorageInGb: s.optional(s.float64()),
      iops: s.optional(s.float64()),
      storageThroughput: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
