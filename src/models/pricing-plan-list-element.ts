import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PricingPlanListElement = {
  /** The name of a pricing plan. */
  name?: string;
  /**
   * The pricing plan Amazon Resource Names (ARN). This can be used to uniquely identify a pricing
   * plan.
   */
  arn?: string;
  /** The pricing plan description. */
  description?: string;
  /** The pricing rules count that's currently associated with this pricing plan list element. */
  size?: number;
  /** The time when the pricing plan was created. */
  creationTime?: number;
  /** The most recent time when the pricing plan was modified. */
  lastModifiedTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pricingPlanListElementSchema: Schema<PricingPlanListElement> = s.object<PricingPlanListElement>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    description: s.optional(s.string()),
    size: s.optional(s.int()),
    creationTime: s.optional(s.int()),
    lastModifiedTime: s.optional(s.int()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      description: "Description",
      size: "Size",
      creationTime: "CreationTime",
      lastModifiedTime: "LastModifiedTime",
    },
  },
  { additionalProperties: s.json() },
);
