import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskResourceUtilizationSchema, type DiskResourceUtilization } from "./disk-resource-utilization.js";
import { ebsResourceUtilizationSchema, type EbsResourceUtilization } from "./ebs-resource-utilization.js";
import {
  networkResourceUtilizationSchema,
  type NetworkResourceUtilization,
} from "./network-resource-utilization.js";

export type Ec2ResourceUtilization = {
  /** The maximum observed or expected CPU utilization of the instance. */
  maxCpuUtilizationPercentage?: string;
  /** The maximum observed or expected memory utilization of the instance. */
  maxMemoryUtilizationPercentage?: string;
  /**
   * The maximum observed or expected storage utilization of the instance. This doesn't include EBS
   * storage.
   */
  maxStorageUtilizationPercentage?: string;
  ebsResourceUtilization?: EbsResourceUtilization;
  diskResourceUtilization?: DiskResourceUtilization;
  networkResourceUtilization?: NetworkResourceUtilization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2ResourceUtilizationSchema: Schema<Ec2ResourceUtilization> = s.object<Ec2ResourceUtilization>(
  {
    maxCpuUtilizationPercentage: s.optional(s.string()),
    maxMemoryUtilizationPercentage: s.optional(s.string()),
    maxStorageUtilizationPercentage: s.optional(s.string()),
    ebsResourceUtilization: s.optional(s.lazy(() => ebsResourceUtilizationSchema)),
    diskResourceUtilization: s.optional(s.lazy(() => diskResourceUtilizationSchema)),
    networkResourceUtilization: s.optional(s.lazy(() => networkResourceUtilizationSchema)),
    _keysMap: {
      maxCpuUtilizationPercentage: "MaxCpuUtilizationPercentage",
      maxMemoryUtilizationPercentage: "MaxMemoryUtilizationPercentage",
      maxStorageUtilizationPercentage: "MaxStorageUtilizationPercentage",
      ebsResourceUtilization: "EBSResourceUtilization",
      diskResourceUtilization: "DiskResourceUtilization",
      networkResourceUtilization: "NetworkResourceUtilization",
    },
  },
  { additionalProperties: s.json() },
);
