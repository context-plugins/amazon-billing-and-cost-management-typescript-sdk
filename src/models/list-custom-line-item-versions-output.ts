import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customLineItemVersionListElementSchema,
  type CustomLineItemVersionListElement,
} from "./custom-line-item-version-list-element.js";

export type ListCustomLineItemVersionsOutput = {
  /** A list of CustomLineItemVersionListElements that are received. */
  customLineItemVersions?: CustomLineItemVersionListElement[];
  /** The pagination token that's used on subsequent calls to retrieve custom line item versions. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomLineItemVersionsOutputSchema: Schema<ListCustomLineItemVersionsOutput> =
  s.object<ListCustomLineItemVersionsOutput>(
    {
      customLineItemVersions: s.optional(s.array(s.lazy(() => customLineItemVersionListElementSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        customLineItemVersions: "CustomLineItemVersions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
