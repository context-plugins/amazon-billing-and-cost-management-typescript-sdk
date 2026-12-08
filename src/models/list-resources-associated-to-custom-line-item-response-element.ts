import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relationshipSchema, type Relationship } from "./relationship.js";

export type ListResourcesAssociatedToCustomLineItemResponseElement = {
  /** The ARN of the associated resource. */
  arn?: string;
  /** The type of relationship between the custom line item and the associated resource. */
  relationship?: Relationship;
  /** The end billing period of the associated resource. */
  endBillingPeriod?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourcesAssociatedToCustomLineItemResponseElementSchema: Schema<ListResourcesAssociatedToCustomLineItemResponseElement> =
  s.object<ListResourcesAssociatedToCustomLineItemResponseElement>(
    {
      arn: s.optional(s.string()),
      relationship: s.optional(s.lazy(() => relationshipSchema)),
      endBillingPeriod: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        relationship: "Relationship",
        endBillingPeriod: "EndBillingPeriod",
      },
    },
    { additionalProperties: s.json() },
  );
