import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of cost allocation tag. You can use AWSGenerated or UserDefined type tags. AWSGenerated
 * type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services
 * resources for cost allocation purposes. UserDefined type tags are tags that you define, create,
 * and apply to resources.
 */
export const TypeAwsCostExplorerServiceTagsApi = {
  AwsGenerated: "AWSGenerated",
  UserDefined: "UserDefined",
} as const;
export type TypeAwsCostExplorerServiceTagsApi =
  | (typeof TypeAwsCostExplorerServiceTagsApi)[keyof typeof TypeAwsCostExplorerServiceTagsApi]
  | (string & {});

export const typeAwsCostExplorerServiceTagsApiSchema: EnumSchema<TypeAwsCostExplorerServiceTagsApi> =
  s.enumOf<TypeAwsCostExplorerServiceTagsApi>(TypeAwsCostExplorerServiceTagsApi);
