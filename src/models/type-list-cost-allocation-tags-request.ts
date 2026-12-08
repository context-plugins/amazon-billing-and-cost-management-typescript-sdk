import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of CostAllocationTag object that are returned for this request. The AWSGenerated type
 * tags are tags that Amazon Web Services defines and applies to support Amazon Web Services
 * resources for cost allocation purposes. The UserDefined type tags are tags that you define,
 * create, and apply to resources.
 */
export const TypeListCostAllocationTagsRequest = {
  AwsGenerated: "AWSGenerated",
  UserDefined: "UserDefined",
} as const;
export type TypeListCostAllocationTagsRequest =
  | (typeof TypeListCostAllocationTagsRequest)[keyof typeof TypeListCostAllocationTagsRequest]
  | (string & {});

export const typeListCostAllocationTagsRequestSchema: EnumSchema<TypeListCostAllocationTagsRequest> =
  s.enumOf<TypeListCostAllocationTagsRequest>(TypeListCostAllocationTagsRequest);
