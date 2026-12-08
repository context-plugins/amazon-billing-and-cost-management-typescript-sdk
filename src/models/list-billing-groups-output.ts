import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingGroupListElementSchema, type BillingGroupListElement } from "./billing-group-list-element.js";

export type ListBillingGroupsOutput = {
  /** A list of BillingGroupListElement retrieved. */
  billingGroups?: BillingGroupListElement[];
  /** The pagination token that's used on subsequent calls to get billing groups. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillingGroupsOutputSchema: Schema<ListBillingGroupsOutput> =
  s.object<ListBillingGroupsOutput>(
    {
      billingGroups: s.optional(s.array(s.lazy(() => billingGroupListElementSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        billingGroups: "BillingGroups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
