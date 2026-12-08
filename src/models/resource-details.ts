import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ec2ResourceDetailsSchema, type Ec2ResourceDetails } from "./ec2-resource-details.js";

export type ResourceDetails = {
  ec2ResourceDetails?: Ec2ResourceDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDetailsSchema: Schema<ResourceDetails> = s.object<ResourceDetails>(
  {
    ec2ResourceDetails: s.optional(s.lazy(() => ec2ResourceDetailsSchema)),
    _keysMap: {
      ec2ResourceDetails: "EC2ResourceDetails",
    },
  },
  { additionalProperties: s.json() },
);
