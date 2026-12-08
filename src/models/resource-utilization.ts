import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ec2ResourceUtilizationSchema, type Ec2ResourceUtilization } from "./ec2-resource-utilization.js";

export type ResourceUtilization = {
  ec2ResourceUtilization?: Ec2ResourceUtilization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceUtilizationSchema: Schema<ResourceUtilization> = s.object<ResourceUtilization>(
  {
    ec2ResourceUtilization: s.optional(s.lazy(() => ec2ResourceUtilizationSchema)),
    _keysMap: {
      ec2ResourceUtilization: "EC2ResourceUtilization",
    },
  },
  { additionalProperties: s.json() },
);
