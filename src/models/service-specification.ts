import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ec2SpecificationSchema, type Ec2Specification } from "./ec2-specification.js";

export type ServiceSpecification = {
  ec2Specification?: Ec2Specification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceSpecificationSchema: Schema<ServiceSpecification> = s.object<ServiceSpecification>(
  {
    ec2Specification: s.optional(s.lazy(() => ec2SpecificationSchema)),
    _keysMap: {
      ec2Specification: "EC2Specification",
    },
  },
  { additionalProperties: s.json() },
);
