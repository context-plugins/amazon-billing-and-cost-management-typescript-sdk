import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountAssociationsListElementSchema,
  type AccountAssociationsListElement,
} from "./account-associations-list-element.js";

export type ListAccountAssociationsOutput = {
  /** The list of linked accounts in the payer account. */
  linkedAccounts?: AccountAssociationsListElement[];
  /** The pagination token that's used on subsequent calls to get accounts. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountAssociationsOutputSchema: Schema<ListAccountAssociationsOutput> =
  s.object<ListAccountAssociationsOutput>(
    {
      linkedAccounts: s.optional(s.array(s.lazy(() => accountAssociationsListElementSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        linkedAccounts: "LinkedAccounts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
