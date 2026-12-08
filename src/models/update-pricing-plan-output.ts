import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePricingPlanOutput = {
  /** The Amazon Resource Name (ARN) of the updated pricing plan. */
  arn?: string;
  /** The name of the pricing plan. The name must be unique to each pricing plan. */
  name?: string;
  /** The new description for the pricing rule. */
  description?: string;
  /** The pricing rules count that's currently associated with this pricing plan list. */
  size?: number;
  /** The most recent time when the pricing plan was modified. */
  lastModifiedTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePricingPlanOutputSchema: Schema<UpdatePricingPlanOutput> =
  s.object<UpdatePricingPlanOutput>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      size: s.optional(s.int()),
      lastModifiedTime: s.optional(s.int()),
      _keysMap: {
        arn: "Arn",
        name: "Name",
        description: "Description",
        size: "Size",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
