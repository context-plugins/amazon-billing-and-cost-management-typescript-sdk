import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkedAccountChargeSchema, type LinkedAccountCharge } from "./linked-account-charge.js";

export type ListEnterpriseSupportLinkedAccountChargesResponse = {
  /** The list of Enterprise Support charges per linked account. */
  linkedAccount: LinkedAccountCharge[];
  /** The pagination token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnterpriseSupportLinkedAccountChargesResponseSchema: Schema<ListEnterpriseSupportLinkedAccountChargesResponse> =
  s.object<ListEnterpriseSupportLinkedAccountChargesResponse>(
    {
      linkedAccount: s.array(s.lazy(() => linkedAccountChargeSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
