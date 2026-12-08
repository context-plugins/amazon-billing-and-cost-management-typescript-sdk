import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relationshipSchema, type Relationship } from "./relationship.js";

export type ListResourcesAssociatedToCustomLineItemFilter = {
  /** The type of relationship between the custom line item and the associated resource. */
  relationship?: Relationship;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourcesAssociatedToCustomLineItemFilterSchema: Schema<ListResourcesAssociatedToCustomLineItemFilter> =
  s.object<ListResourcesAssociatedToCustomLineItemFilter>(
    {
      relationship: s.optional(s.lazy(() => relationshipSchema)),
      _keysMap: {
        relationship: "Relationship",
      },
    },
    { additionalProperties: s.json() },
  );
