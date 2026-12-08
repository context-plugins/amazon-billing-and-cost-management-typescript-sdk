import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listResourcesAssociatedToCustomLineItemResponseElementSchema,
  type ListResourcesAssociatedToCustomLineItemResponseElement,
} from "./list-resources-associated-to-custom-line-item-response-element.js";

export type ListResourcesAssociatedToCustomLineItemOutput = {
  /** The custom line item ARN for which the resource associations are listed. */
  arn?: string;
  /**
   * A list of ListResourcesAssociatedToCustomLineItemResponseElement for each resource association
   * retrieved.
   */
  associatedResources?: ListResourcesAssociatedToCustomLineItemResponseElement[];
  /** The pagination token to be used in subsequent requests to retrieve additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourcesAssociatedToCustomLineItemOutputSchema: Schema<ListResourcesAssociatedToCustomLineItemOutput> =
  s.object<ListResourcesAssociatedToCustomLineItemOutput>(
    {
      arn: s.optional(s.string()),
      associatedResources: s.optional(
        s.array(s.lazy(() => listResourcesAssociatedToCustomLineItemResponseElementSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        associatedResources: "AssociatedResources",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
