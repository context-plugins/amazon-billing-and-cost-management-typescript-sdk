import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ec2InstanceDetailsSchema, type Ec2InstanceDetails } from "./ec2-instance-details.js";
import {
  elastiCacheInstanceDetailsSchema,
  type ElastiCacheInstanceDetails,
} from "./elasti-cache-instance-details.js";
import { esInstanceDetailsSchema, type EsInstanceDetails } from "./es-instance-details.js";
import { memoryDbInstanceDetailsSchema, type MemoryDbInstanceDetails } from "./memory-db-instance-details.js";
import { rdsInstanceDetailsSchema, type RdsInstanceDetails } from "./rds-instance-details.js";
import { redshiftInstanceDetailsSchema, type RedshiftInstanceDetails } from "./redshift-instance-details.js";

export type InstanceDetails = {
  ec2InstanceDetails?: Ec2InstanceDetails;
  rdsInstanceDetails?: RdsInstanceDetails;
  redshiftInstanceDetails?: RedshiftInstanceDetails;
  elastiCacheInstanceDetails?: ElastiCacheInstanceDetails;
  esInstanceDetails?: EsInstanceDetails;
  memoryDbInstanceDetails?: MemoryDbInstanceDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceDetailsSchema: Schema<InstanceDetails> = s.object<InstanceDetails>(
  {
    ec2InstanceDetails: s.optional(s.lazy(() => ec2InstanceDetailsSchema)),
    rdsInstanceDetails: s.optional(s.lazy(() => rdsInstanceDetailsSchema)),
    redshiftInstanceDetails: s.optional(s.lazy(() => redshiftInstanceDetailsSchema)),
    elastiCacheInstanceDetails: s.optional(s.lazy(() => elastiCacheInstanceDetailsSchema)),
    esInstanceDetails: s.optional(s.lazy(() => esInstanceDetailsSchema)),
    memoryDbInstanceDetails: s.optional(s.lazy(() => memoryDbInstanceDetailsSchema)),
    _keysMap: {
      ec2InstanceDetails: "EC2InstanceDetails",
      rdsInstanceDetails: "RDSInstanceDetails",
      redshiftInstanceDetails: "RedshiftInstanceDetails",
      elastiCacheInstanceDetails: "ElastiCacheInstanceDetails",
      esInstanceDetails: "ESInstanceDetails",
      memoryDbInstanceDetails: "MemoryDBInstanceDetails",
    },
  },
  { additionalProperties: s.json() },
);
